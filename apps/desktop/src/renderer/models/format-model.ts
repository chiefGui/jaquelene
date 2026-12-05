import { Capability, type Effort, type Model } from "#bridge/providers.ts";
import { formatTokens } from "#renderer/format-tokens.ts";

export const effortLabels: Record<Effort, string> = {
  none: "Off",
  minimal: "Minimal",
  low: "Low",
  medium: "Medium",
  high: "High",
  xhigh: "Extra high",
  max: "Max",
};

const priceFormat = new Intl.NumberFormat("en", {
  style: "currency",
  currency: "USD",
  trailingZeroDisplay: "stripIfInteger",
});

export const capabilityLabels: Record<Capability, string> = {
  vision: "Vision",
  reasoning: "Reasoning",
  tools: "Tools",
  imageGeneration: "Image generation",
};

export function describeCapabilities({ capabilities, contextLength }: Model) {
  const shown = Capability.literals.filter((capability) => capabilities.includes(capability));
  const context = contextLength === null ? [] : [`${formatTokens(contextLength)} context`];
  return [...shown.map((capability) => capabilityLabels[capability]), ...context].join(" · ");
}

export function describeCost({ pricing }: Model) {
  if (pricing._tag === "Subscription") return "No extra cost with your subscription";
  if (pricing._tag === "PayPerUse") return "Charged per use";
  const { inputPerMillion, outputPerMillion } = pricing;
  if (inputPerMillion === 0 && outputPerMillion === 0) return "Free";
  return `${priceFormat.format(inputPerMillion)} in · ${priceFormat.format(outputPerMillion)} out per million tokens`;
}
