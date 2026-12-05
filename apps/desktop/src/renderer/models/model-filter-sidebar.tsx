import AiBrain03Icon from "@hugeicons-pro/core-stroke-rounded/AiBrain03Icon";
import Building03Icon from "@hugeicons-pro/core-stroke-rounded/Building03Icon";
import Coins01Icon from "@hugeicons-pro/core-stroke-rounded/Coins01Icon";
import Plug01Icon from "@hugeicons-pro/core-stroke-rounded/Plug01Icon";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import { Button } from "@jaquelene/ui/button";
import { ScrollArea } from "@jaquelene/ui/scroll-area";
import { type Brand, Capability, type Provider } from "#bridge/providers.ts";
import { BrandLogo } from "#renderer/brands/brand-logo.tsx";
import { capabilityLabels } from "#renderer/models/format-model.ts";
import {
  costKinds,
  costLabels,
  countFilters,
  type ModelFilters,
  noFilters,
} from "#renderer/models/model-filters.ts";
import { SelectionTick } from "#renderer/models/selection-tick.tsx";
import { toggleValue } from "#renderer/toggle-value.ts";

interface Choice<Value extends string> {
  value: Value;
  label: string;
  brand?: Brand;
}

interface FilterSection {
  label: string;
  icon: IconSvgElement;
  choices: readonly Choice<string>[];
  isSelected: (value: string) => boolean;
  toggle: (value: string) => void;
}

interface SectionInput<Value extends string> {
  label: string;
  icon: IconSvgElement;
  choices: readonly Choice<Value>[];
  selected: readonly Value[];
  set: (values: readonly Value[]) => void;
}

function section<Value extends string>({
  label,
  icon,
  choices,
  selected,
  set,
}: SectionInput<Value>): FilterSection {
  return {
    label,
    icon,
    choices,
    isSelected: (value) => selected.some((known) => known === value),
    toggle: (value) => {
      const choice = choices.find((known) => known.value === value);
      if (choice) set(toggleValue(selected, choice.value));
    },
  };
}

interface Props {
  filters: ModelFilters;
  providers: readonly Provider[];
  makers: readonly Brand[];
  onChange: (filters: ModelFilters) => void;
}

function filterSections({ filters, providers, makers, onChange }: Props) {
  return [
    section({
      label: "Provider",
      icon: Plug01Icon,
      choices: providers.map(({ id, name }) => ({ value: id, label: name, brand: { id, name } })),
      selected: filters.providers,
      set: (values) => onChange({ ...filters, providers: values }),
    }),
    section({
      label: "Capability",
      icon: AiBrain03Icon,
      choices: Capability.literals.map((value) => ({ value, label: capabilityLabels[value] })),
      selected: filters.capabilities,
      set: (values) => onChange({ ...filters, capabilities: values }),
    }),
    section({
      label: "Cost",
      icon: Coins01Icon,
      choices: costKinds.map((value) => ({ value, label: costLabels[value] })),
      selected: filters.costs,
      set: (values) => onChange({ ...filters, costs: values }),
    }),
    section({
      label: "Maker",
      icon: Building03Icon,
      choices: makers.map((brand) => ({ value: brand.id, label: brand.name, brand })),
      selected: filters.makers,
      set: (values) => onChange({ ...filters, makers: values }),
    }),
  ];
}

function ChoiceLabel({ label, brand }: Choice<string>) {
  return (
    <>
      {brand && <BrandLogo brand={brand} />}
      <span className="truncate">{label}</span>
    </>
  );
}

export function ModelFilterSidebar(props: Props) {
  return (
    <ScrollArea
      aria-label="Filters"
      className="w-48 shrink-0 border-r border-edge"
      contentClassName="grid gap-3 p-1.5"
    >
      {filterSections(props).map(({ label, icon, choices, isSelected, toggle }) => (
        <section key={label} aria-label={label} className="grid">
          <h3 className="flex h-7 items-center gap-2 px-2 text-xs font-medium text-muted">
            <HugeiconsIcon icon={icon} className="size-3.5" />
            {label}
          </h3>
          {choices.map((choice) => (
            <button
              key={choice.value}
              type="button"
              aria-pressed={isSelected(choice.value)}
              className="interactive-quiet inner-rounded-1.5 flex h-7 min-w-0 items-center gap-2 px-2 text-left aria-pressed:text-foreground"
              onClick={() => toggle(choice.value)}
            >
              <SelectionTick isSelected={isSelected(choice.value)} />
              <ChoiceLabel {...choice} />
            </button>
          ))}
        </section>
      ))}
      {countFilters(props.filters) > 0 && (
        <Button
          variant="ghost"
          className="justify-self-start"
          onClick={() => props.onChange(noFilters)}
        >
          Clear filters
        </Button>
      )}
    </ScrollArea>
  );
}
