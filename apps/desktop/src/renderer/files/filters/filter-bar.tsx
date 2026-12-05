import Cancel01Icon from "@hugeicons-pro/core-stroke-rounded/Cancel01Icon";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@jaquelene/ui/button";
import { FilterChip } from "@jaquelene/ui/filter-chip";
import { Menu } from "@jaquelene/ui/menu";
import { useState } from "react";
import type { Rule } from "#bridge/file-query.ts";
import { AddFilter } from "#renderer/files/filters/add-filter.tsx";
import { ChoiceLabel } from "#renderer/files/filters/choice-label.tsx";
import { type Choice, type Facet, facetOf } from "#renderer/files/filters/facets.ts";
import { type FilterEditor, otherJoin, replaceAt } from "#renderer/files/filters/filter.ts";
import { labelOf, useChoicesOf } from "#renderer/files/filters/use-choices.ts";
import { menuTick } from "#renderer/menu-tick.tsx";
import { toggleValue } from "#renderer/toggle-value.ts";

const summaryLimit = 2;

function operatorOf(negated: boolean, count: number) {
  if (negated) return count > 1 ? "is none of" : "is not";
  return count > 1 ? "is any of" : "is";
}

function summaryOf(facet: Facet, choices: readonly Choice[], values: readonly string[]) {
  if (values.length > summaryLimit) return `${values.length} ${facet.noun}`;
  return values.map((value) => labelOf(choices, value)).join(", ");
}

interface RuleProps {
  rule: Rule;
  onChange: (rule: Rule | null) => void;
}

function RuleValues({
  facet,
  choices,
  selected,
  onSelect,
}: {
  facet: Facet;
  choices: readonly Choice[];
  selected: readonly string[];
  onSelect: (values: readonly string[]) => void;
}) {
  if (!facet.multiple) {
    return (
      <Menu.RadioGroup value={selected[0] ?? null} onValueChange={(value) => onSelect([value])}>
        {choices.map((choice) => (
          <Menu.RadioItem key={choice.value} value={choice.value} indicator={menuTick} closeOnClick>
            <ChoiceLabel {...choice} />
          </Menu.RadioItem>
        ))}
      </Menu.RadioGroup>
    );
  }
  return choices.map((choice) => (
    <Menu.CheckboxItem
      key={choice.value}
      checked={selected.includes(choice.value)}
      indicator={menuTick}
      onCheckedChange={() => onSelect(toggleValue(selected, choice.value))}
    >
      <ChoiceLabel {...choice} />
    </Menu.CheckboxItem>
  ));
}

function RuleChip({ rule, onChange }: RuleProps) {
  const facet = facetOf(rule.facet);
  const choices = useChoicesOf()(facet);
  const [emptied, setEmptied] = useState<Rule>();
  const selected = emptied === rule ? [] : rule.values;

  function select(values: readonly string[]) {
    if (values.length === 0) return setEmptied(rule);
    setEmptied(undefined);
    onChange({ ...rule, values });
  }

  return (
    <FilterChip.Root>
      <FilterChip.Label icon={<HugeiconsIcon icon={facet.icon} />}>{facet.label}</FilterChip.Label>
      <Menu.Root>
        <Menu.Trigger render={<FilterChip.Button className="text-muted" />}>
          {operatorOf(rule.negated, rule.values.length)}
        </Menu.Trigger>
        <Menu.Content>
          <Menu.RadioGroup
            value={rule.negated}
            onValueChange={(negated: boolean) => onChange({ ...rule, negated })}
          >
            <Menu.RadioItem value={false} indicator={menuTick} closeOnClick>
              is
            </Menu.RadioItem>
            <Menu.RadioItem value indicator={menuTick} closeOnClick>
              is not
            </Menu.RadioItem>
          </Menu.RadioGroup>
        </Menu.Content>
      </Menu.Root>
      <Menu.Root onOpenChange={(open) => !open && selected.length === 0 && onChange(null)}>
        <Menu.Trigger render={<FilterChip.Button />}>
          {summaryOf(facet, choices, rule.values)}
        </Menu.Trigger>
        <Menu.Content>
          <RuleValues facet={facet} choices={choices} selected={selected} onSelect={select} />
        </Menu.Content>
      </Menu.Root>
      <FilterChip.Remove
        label={facet.label}
        icon={<HugeiconsIcon icon={Cancel01Icon} />}
        onRemove={() => onChange(null)}
      />
    </FilterChip.Root>
  );
}

export function FilterBar({ filter, onChange }: FilterEditor) {
  return (
    <div className="flex shrink-0 flex-wrap items-center gap-1.5 border-b border-line px-3 py-2">
      {filter.map((rule, index) => (
        <span key={index} className="flex max-w-full items-center gap-1.5">
          {index > 0 && (
            <FilterChip.Join
              aria-label={`Switch to ${otherJoin(rule.join)}`}
              onClick={() => onChange(filter.with(index, { ...rule, join: otherJoin(rule.join) }))}
            >
              {rule.join}
            </FilterChip.Join>
          )}
          <RuleChip rule={rule} onChange={(next) => onChange(replaceAt(filter, index, next))} />
        </span>
      ))}
      <AddFilter filter={filter} onChange={onChange} compact />
      <Button variant="ghost" className="ml-auto text-sm" onClick={() => onChange([])}>
        Clear filters
      </Button>
    </div>
  );
}
