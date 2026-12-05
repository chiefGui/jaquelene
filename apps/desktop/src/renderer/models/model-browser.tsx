import { Button } from "@jaquelene/ui/button";
import { ScrollArea } from "@jaquelene/ui/scroll-area";
import { Link } from "@tanstack/react-router";
import { defaultRangeExtractor, useVirtualizer } from "@tanstack/react-virtual";
import {
  type KeyboardEvent,
  type ReactNode,
  type RefObject,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import type { Brand, ModelChoice, ModelsState, Provider } from "#bridge/providers.ts";
import { BrandLogo } from "#renderer/brands/brand-logo.tsx";
import { useFavoriteModels } from "#renderer/models/favorite-models.ts";
import { useFavoriteShortcutLabels } from "#renderer/models/favorite-shortcuts.ts";
import { describeCapabilities, describeCost } from "#renderer/models/format-model.ts";
import {
  createOption,
  findOption,
  isSameModel,
  type ModelOption,
} from "#renderer/models/model-choice.ts";
import { ModelFilterSidebar } from "#renderer/models/model-filter-sidebar.tsx";
import {
  countFilters,
  matchesFilters,
  matchesSearch,
  noFilters,
} from "#renderer/models/model-filters.ts";
import { ModelRow } from "#renderer/models/model-row.tsx";
import { providerSettingsPath } from "#renderer/providers/providers.ts";

const groupSize = 8;
const rowHeight = 32;
const headingHeight = 30;
const listPadding = 6;

type Item =
  | { _tag: "Heading"; key: string; label: string }
  | {
      _tag: "Option";
      key: string;
      option: ModelOption;
      inFavorites: boolean;
      showsProvider: boolean;
    }
  | { _tag: "More"; key: string; providerId: string; count: number }
  | { _tag: "Connect"; key: string; provider: Provider };

type OptionItem = Extract<Item, { _tag: "Option" }>;

function isOption(item: Item | undefined): item is OptionItem {
  return item?._tag === "Option";
}

function optionsOf(provider: Provider, effort: ModelChoice["effort"]) {
  return provider.models._tag === "Ready"
    ? provider.models.models.map((model) => createOption(provider, model, effort))
    : [];
}

function makersOf(options: readonly ModelOption[]) {
  const makers = new Map<string, Brand>();
  for (const { model } of options) makers.set(model.maker.id, model.maker);
  return [...makers.values()].sort((a, b) => a.name.localeCompare(b.name));
}

function optionItem(section: string, option: ModelOption, inFavorites: boolean): OptionItem {
  const { provider, model } = option.choice;
  return {
    _tag: "Option",
    key: `${section}:${provider}/${model}`,
    option,
    inFavorites,
    showsProvider: section !== provider,
  };
}

interface BrowseInput {
  providers: readonly Provider[];
  favorites: readonly ModelOption[];
  expanded: ReadonlySet<string>;
  effort: ModelChoice["effort"];
}

function browseItems({ providers, favorites, expanded, effort }: BrowseInput): Item[] {
  const items: Item[] = [];
  if (favorites.length > 0) {
    items.push({ _tag: "Heading", key: "heading:favorites", label: "Favorites" });
    items.push(...favorites.map((option) => optionItem("favorites", option, true)));
  }
  for (const provider of providers) {
    const options = optionsOf(provider, effort);
    if (options.length === 0) continue;
    items.push({ _tag: "Heading", key: `heading:${provider.id}`, label: provider.name });
    const shown = expanded.has(provider.id) ? options : options.slice(0, groupSize);
    items.push(...shown.map((option) => optionItem(provider.id, option, false)));
    if (shown.length < options.length) {
      items.push({
        _tag: "More",
        key: `more:${provider.id}`,
        providerId: provider.id,
        count: options.length,
      });
    }
  }
  const unready = providers.filter(({ models }) => models._tag !== "Ready");
  if (unready.length > 0) {
    items.push({ _tag: "Heading", key: "heading:connect", label: "Connect more" });
    items.push(
      ...unready.map((provider): Item => ({
        _tag: "Connect",
        key: `connect:${provider.id}`,
        provider,
      })),
    );
  }
  return items;
}

function resultItems(results: readonly ModelOption[]): Item[] {
  if (results.length === 0) return [];
  const label = `${results.length} ${results.length === 1 ? "model" : "models"}`;
  return [
    { _tag: "Heading", key: "heading:results", label },
    ...results.map((option) => optionItem("results", option, false)),
  ];
}

interface Props {
  providers: readonly Provider[];
  selected: ModelOption | undefined;
  searchRef: RefObject<HTMLInputElement | null>;
  aside: ReactNode;
  onChoose: (choice: ModelChoice) => void;
  onConfirm: (choice: ModelChoice) => void;
}

export function ModelBrowser({
  providers,
  selected,
  searchRef,
  aside,
  onChoose,
  onConfirm,
}: Props) {
  const listId = useId();
  const scroller = useRef<HTMLDivElement>(null);
  const { favorites, isFavorite, toggle } = useFavoriteModels();
  const getShortcut = useFavoriteShortcutLabels(providers);
  const [initialFavorites] = useState(favorites);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(noFilters);
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(new Set());
  const effort = selected?.choice.effort ?? null;
  const all = useMemo(
    () => providers.flatMap((provider) => optionsOf(provider, effort)),
    [providers, effort],
  );
  const makers = useMemo(() => makersOf(all), [all]);

  const shownFavorites = [
    ...initialFavorites.map(
      (initial) => favorites.find((favorite) => isSameModel(favorite, initial)) ?? initial,
    ),
    ...favorites.filter(
      (favorite) => !initialFavorites.some((initial) => isSameModel(initial, favorite)),
    ),
  ].flatMap((favorite) => findOption(providers, favorite) ?? []);

  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const isNarrowed = words.length > 0 || countFilters(filters) > 0;
  const items = isNarrowed
    ? resultItems(
        all.filter((option) => matchesSearch(option, words) && matchesFilters(option, filters)),
      )
    : browseItems({ providers, favorites: shownFavorites, expanded, effort });

  const [highlightedKey, setHighlightedKey] = useState(
    () =>
      items.find(
        (item) => isOption(item) && selected && isSameModel(item.option.choice, selected.choice),
      )?.key,
  );
  const foundIndex = items.findIndex((item) => item.key === highlightedKey);
  const highlightedIndex = foundIndex >= 0 ? foundIndex : items.findIndex(isOption);
  const highlighted = items[highlightedIndex];
  const highlightedOption = isOption(highlighted) ? highlighted.option : undefined;
  const [initialIndex] = useState(highlightedIndex);
  const getOptionId = (index: number) => `${listId}-${index}`;

  const virtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => scroller.current,
    estimateSize: (index) => (items[index]?._tag === "Heading" ? headingHeight : rowHeight),
    getItemKey: (index) => items[index]?.key ?? index,
    paddingStart: listPadding,
    paddingEnd: listPadding,
    scrollPaddingStart: listPadding + headingHeight,
    scrollPaddingEnd: listPadding,
    overscan: 8,
    rangeExtractor: (range) => {
      const indexes = new Set([...defaultRangeExtractor(range), Math.max(0, highlightedIndex)]);
      return [...indexes].sort((a, b) => a - b);
    },
  });

  useEffect(() => {
    if (initialIndex >= 0) virtualizer.scrollToIndex(initialIndex, { align: "center" });
  }, [virtualizer, initialIndex]);

  function narrow(change: () => void) {
    change();
    setHighlightedKey(undefined);
    virtualizer.scrollToOffset(0);
  }

  function step(direction: 1 | -1) {
    const optionIndexes = items.flatMap((item, index) => (isOption(item) ? [index] : []));
    if (optionIndexes.length === 0) return;
    const position = optionIndexes.indexOf(highlightedIndex);
    const next =
      optionIndexes[(position + direction + optionIndexes.length) % optionIndexes.length] ?? 0;
    setHighlightedKey(items[next]?.key);
    virtualizer.scrollToIndex(next);
    searchRef.current?.focus();
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Enter" && event.target === searchRef.current) {
      event.preventDefault();
      if (highlightedOption) onConfirm(highlightedOption.choice);
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      step(event.key === "ArrowDown" ? 1 : -1);
    }
  }

  const filterProps = {
    filters,
    providers,
    makers,
    onChange: (next: typeof filters) => narrow(() => setFilters(next)),
  };

  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col" onKeyDown={handleKeyDown}>
      <div className="flex h-11 shrink-0 items-center border-b border-edge">
        <input
          ref={searchRef}
          autoFocus
          type="search"
          role="combobox"
          aria-label="Search models"
          aria-autocomplete="list"
          aria-expanded
          aria-controls={listId}
          aria-activedescendant={highlightedOption && getOptionId(highlightedIndex)}
          className="h-full min-w-0 flex-1 appearance-none bg-transparent px-4 outline-none"
          placeholder="Search all models…"
          value={search}
          onChange={(event) => {
            const { value } = event.currentTarget;
            narrow(() => setSearch(value));
          }}
        />
      </div>
      <div className="flex min-h-0 flex-1">
        <ModelFilterSidebar {...filterProps} />
        <div className="flex min-w-0 flex-1 flex-col">
          <ScrollArea ref={scroller} tabIndex={-1} className="flex-1">
            {items.length === 0 && <p className="px-3.5 py-3 text-muted">No models match</p>}
            <div
              id={listId}
              role="listbox"
              aria-label="Models"
              className="relative"
              style={{ height: items.length === 0 ? 0 : virtualizer.getTotalSize() }}
              onMouseDown={(event) => event.preventDefault()}
            >
              {virtualizer.getVirtualItems().map(({ index, key, start, size }) => {
                const item = items[index];
                if (!item) return null;
                return (
                  <div
                    key={key}
                    role="presentation"
                    className="absolute inset-x-1.5 top-0"
                    style={{ height: size, transform: `translateY(${start}px)` }}
                  >
                    {item._tag === "Heading" && (
                      <div className="flex h-full items-end px-2 pb-1 text-xs font-medium text-muted">
                        {item.label}
                      </div>
                    )}
                    {item._tag === "Connect" && <ConnectRow provider={item.provider} />}
                    {item._tag === "More" && (
                      <button
                        type="button"
                        className="interactive-quiet inner-rounded-1.5 h-full w-full pl-8 text-left"
                        onClick={() =>
                          setExpanded((current) => new Set([...current, item.providerId]))
                        }
                      >
                        Show all {item.count}
                      </button>
                    )}
                    {item._tag === "Option" && (
                      <ModelRow
                        id={getOptionId(index)}
                        option={item.option}
                        showsEffort={item.inFavorites}
                        showsProvider={item.showsProvider}
                        shortcut={item.inFavorites ? getShortcut(item.option.choice) : undefined}
                        isSelected={
                          selected !== undefined && isSameModel(selected.choice, item.option.choice)
                        }
                        isHighlighted={index === highlightedIndex}
                        isFavorite={isFavorite(item.option.choice)}
                        onHighlight={() => setHighlightedKey(item.key)}
                        onChoose={() => onChoose(item.option.choice)}
                        onToggleFavorite={() => toggle(item.option.choice)}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </ScrollArea>
          {highlightedOption && <ModelDetails option={highlightedOption} />}
        </div>
        {aside}
      </div>
    </div>
  );
}

export function hasAnyModels(providers: readonly Provider[]) {
  return providers.some(({ models }) => models._tag === "Ready" && models.models.length > 0);
}

const connectLabels: Record<Exclude<ModelsState["_tag"], "Ready">, string> = {
  Loading: "Loading…",
  ActionNeeded: "Connect",
  Failed: "Settings",
};

function ConnectRow({ provider }: { provider: Provider }) {
  const { models } = provider;
  return (
    <div className="flex h-full items-center gap-2 pr-1 pl-2">
      <BrandLogo brand={provider} />
      <span className="min-w-0 flex-1 truncate">{provider.name}</span>
      {models._tag === "Ready" ? null : models._tag === "Loading" ? (
        <span className="text-muted shimmer-text">{connectLabels.Loading}</span>
      ) : (
        <Button nativeButton={false} render={<Link to={providerSettingsPath(provider.id)} />}>
          {connectLabels[models._tag]}
        </Button>
      )}
    </div>
  );
}

export function NoModels({ providers }: { providers: readonly Provider[] }) {
  return (
    <div className="grid p-1.5">
      <p className="px-2 pt-1.5 pb-2 font-medium">Connect a provider</p>
      {providers.map((provider) => (
        <div key={provider.id} className="h-9">
          <ConnectRow provider={provider} />
        </div>
      ))}
    </div>
  );
}

function ModelDetails({ option: { provider, model } }: { option: ModelOption }) {
  return (
    <footer className="grid shrink-0 gap-0.5 border-t border-edge px-3.5 py-2.5">
      <p className="flex min-w-0 items-center gap-2">
        <BrandLogo brand={model.maker} />
        <span className="truncate font-medium">{model.name}</span>
        <span className="shrink-0 text-muted">
          {model.maker.name} via {provider.name}
        </span>
      </p>
      <p className="truncate text-muted">{describeCapabilities(model)}</p>
      <p className="truncate text-muted tabular-nums">{describeCost(model)}</p>
    </footer>
  );
}
