import StarIcon from "@hugeicons-pro/core-stroke-rounded/StarIcon";
import { HugeiconsIcon } from "@hugeicons/react";
import { IconButton } from "@jaquelene/ui/icon-button";
import { BrandLogo } from "#renderer/brands/brand-logo.tsx";
import { effortLabels } from "#renderer/models/format-model.ts";
import type { ModelOption } from "#renderer/models/model-choice.ts";
import { SelectionTick } from "#renderer/models/selection-tick.tsx";

interface Props {
  id: string;
  option: ModelOption;
  showsEffort: boolean;
  showsProvider: boolean;
  shortcut: string | undefined;
  isSelected: boolean;
  isHighlighted: boolean;
  isFavorite: boolean;
  onHighlight: () => void;
  onChoose: () => void;
  onToggleFavorite: () => void;
}

export function ModelRow({
  id,
  option: { provider, model, choice },
  showsEffort,
  showsProvider,
  shortcut,
  isSelected,
  isHighlighted,
  isFavorite,
  onHighlight,
  onChoose,
  onToggleFavorite,
}: Props) {
  return (
    <div
      role="presentation"
      data-highlighted={isHighlighted || undefined}
      data-selected={isSelected || undefined}
      className="group/row list-option inner-rounded-1.5 flex h-full items-center pr-2"
      onPointerMove={({ movementX, movementY }) => {
        if (movementX !== 0 || movementY !== 0) onHighlight();
      }}
    >
      <div
        id={id}
        role="option"
        aria-selected={isSelected}
        className="flex h-full min-w-0 flex-1 items-center gap-2 pl-2"
        onClick={onChoose}
      >
        <SelectionTick isSelected={isSelected} />
        <BrandLogo brand={model.maker} />
        <span className="truncate">{model.name}</span>
        {showsEffort && choice.effort && (
          <span className="shrink-0 text-muted">{effortLabels[choice.effort]}</span>
        )}
      </div>
      {showsProvider && <span className="shrink-0 px-2 text-muted">{provider.name}</span>}
      {shortcut && <span className="shrink-0 px-2 text-muted">{shortcut}</span>}
      <IconButton
        aria-label={
          isFavorite ? `Remove ${model.name} from favorites` : `Add ${model.name} to favorites`
        }
        aria-pressed={isFavorite}
        tabIndex={isHighlighted ? 0 : -1}
        className="size-6 opacity-0 group-data-highlighted/row:opacity-100 focus-visible:opacity-100 aria-pressed:text-favorite aria-pressed:opacity-100 [&_svg]:size-3.5 aria-pressed:[&_svg]:fill-current"
        onClick={onToggleFavorite}
      >
        <HugeiconsIcon icon={StarIcon} />
      </IconButton>
    </div>
  );
}
