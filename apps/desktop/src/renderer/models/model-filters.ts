import type { Capability, Model } from "#bridge/providers.ts";
import type { ModelOption } from "#renderer/models/model-choice.ts";

export const costKinds = ["subscription", "free", "cheap"] as const;
export type CostKind = (typeof costKinds)[number];

const cheapPerMillion = 1;

export interface ModelFilters {
  readonly providers: readonly string[];
  readonly capabilities: readonly Capability[];
  readonly costs: readonly CostKind[];
  readonly makers: readonly string[];
}

export const noFilters: ModelFilters = { providers: [], capabilities: [], costs: [], makers: [] };

export const costLabels: Record<CostKind, string> = {
  subscription: "With your subscription",
  free: "Free",
  cheap: "Under $1 per million tokens",
};

const costTests: Record<CostKind, (model: Model) => boolean> = {
  subscription: ({ pricing }) => pricing._tag === "Subscription",
  free: ({ pricing }) =>
    pricing._tag === "Metered" && pricing.inputPerMillion === 0 && pricing.outputPerMillion === 0,
  cheap: ({ pricing }) => pricing._tag === "Metered" && pricing.inputPerMillion < cheapPerMillion,
};

export function countFilters(filters: ModelFilters) {
  return Object.values(filters).reduce((count, values) => count + values.length, 0);
}

export function matchesFilters({ provider, model }: ModelOption, filters: ModelFilters) {
  const { providers, capabilities, costs, makers } = filters;
  return (
    (providers.length === 0 || providers.includes(provider.id)) &&
    capabilities.every((capability) => model.capabilities.includes(capability)) &&
    (costs.length === 0 || costs.some((cost) => costTests[cost](model))) &&
    (makers.length === 0 || makers.includes(model.maker.id))
  );
}

export function matchesSearch({ provider, model }: ModelOption, words: readonly string[]) {
  const text = `${model.maker.name} ${model.name} ${model.id} ${provider.name}`.toLowerCase();
  return words.every((word) => text.includes(word));
}
