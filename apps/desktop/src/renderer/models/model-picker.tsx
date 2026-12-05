import ArrowDown01Icon from "@hugeicons-pro/core-stroke-rounded/ArrowDown01Icon";
import { HugeiconsIcon } from "@hugeicons/react";
import { Dialog } from "@jaquelene/ui/dialog";
import { useRef, useState } from "react";
import type { ModelChoice, ModelsState, Provider } from "#bridge/providers.ts";
import { BrandLogo } from "#renderer/brands/brand-logo.tsx";
import { effortLabels } from "#renderer/models/format-model.ts";
import { hasAnyModels, ModelBrowser, NoModels } from "#renderer/models/model-browser.tsx";
import type { ModelSelection } from "#renderer/models/model-choice.ts";
import { ReasoningList } from "#renderer/models/reasoning-list.tsx";

interface Props {
  modelSelection: ModelSelection;
  getFinalFocus?: () => HTMLElement | null;
  choosesEffort?: boolean;
}

export function ModelPicker({ modelSelection, getFinalFocus, choosesEffort = true }: Props) {
  const { providers, selected, choose } = modelSelection;
  const [isOpen, setIsOpen] = useState(false);
  const search = useRef<HTMLInputElement>(null);
  const isReady = hasAnyModels(providers);
  const showsReasoning = choosesEffort && selected !== undefined;

  function confirm(choice: ModelChoice) {
    choose(choice);
    setIsOpen(false);
  }

  return (
    <>
      <button
        type="button"
        aria-label={selected ? `Model: ${selected.model.name}` : "Choose a model"}
        className="interactive-quiet flex h-7 min-w-0 items-center gap-1.5 rounded-lg px-2.5"
        onClick={() => setIsOpen(true)}
      >
        {selected ? (
          <>
            <BrandLogo brand={selected.model.maker} />
            <span className="truncate">{selected.model.name}</span>
            {showsReasoning && selected.choice.effort && (
              <span className="shrink-0 opacity-60">{effortLabels[selected.choice.effort]}</span>
            )}
          </>
        ) : (
          <NoModel providers={providers} />
        )}
        <HugeiconsIcon icon={ArrowDown01Icon} className="size-3.5 shrink-0" />
      </button>
      <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
        <Dialog.Content
          initialFocus={search}
          finalFocus={getFinalFocus}
          className={isReady ? "flex h-[min(36rem,80vh)] w-200 max-w-[92vw] flex-col" : "w-80"}
        >
          <Dialog.Title className="sr-only">Choose a model</Dialog.Title>
          {isReady ? (
            <ModelBrowser
              providers={providers}
              selected={selected}
              searchRef={search}
              aside={showsReasoning && <ReasoningList selected={selected} onChoose={choose} />}
              onChoose={choose}
              onConfirm={confirm}
            />
          ) : (
            <NoModels providers={providers} />
          )}
        </Dialog.Content>
      </Dialog.Root>
    </>
  );
}

function NoModel({ providers }: { providers: readonly Provider[] }) {
  const hasStatus = (status: ModelsState["_tag"]) =>
    providers.some(({ models }) => models._tag === status);

  if (hasStatus("Ready")) return "Choose a model";
  if (hasStatus("Loading")) return <span className="shimmer-text">Loading models…</span>;
  return hasStatus("Failed") ? "Couldn’t load models" : "Connect a provider";
}
