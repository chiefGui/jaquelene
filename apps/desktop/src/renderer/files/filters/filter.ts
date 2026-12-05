import type { FacetKey, Filter, Join, Rule } from "#bridge/file-query.ts";

export interface FilterEditor {
  filter: Filter;
  onChange: (filter: Filter) => void;
}

export function newRule(facet: FacetKey, value: string): Rule {
  return { facet, values: [value], negated: false, join: "and" };
}

export function otherJoin(join: Join): Join {
  return join === "and" ? "or" : "and";
}

export function replaceAt(filter: Filter, index: number, next: Rule | null): Filter {
  return next === null || next.values.length === 0
    ? filter.toSpliced(index, 1)
    : filter.with(index, next);
}
