import ArrowUp02Icon from "@hugeicons-pro/core-stroke-rounded/ArrowUp02Icon";
import ImageAdd02Icon from "@hugeicons-pro/core-stroke-rounded/ImageAdd02Icon";
import StopIcon from "@hugeicons-pro/core-stroke-rounded/StopIcon";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Trigger } from "@jaquelene/markdown/editor";
import { enterShortcut, escapeShortcut } from "@jaquelene/ui/keyboard";
import { toasts } from "@jaquelene/ui/toast";
import { TooltipButton } from "@jaquelene/ui/tooltip-button";
import { createContext, type ReactNode, type Ref, use, useState } from "react";
import type { NamedFile } from "#bridge/files.ts";
import type { ModelChoice } from "#bridge/providers.ts";
import { useComposer } from "#renderer/chats/composer/context.ts";
import { Composer } from "#renderer/chats/composer/index.ts";
import { type Draft, returnToDraft } from "#renderer/chats/drafts.ts";
import { type StopStatus, useStop } from "#renderer/chats/use-stop.ts";
import { mentionOpener } from "#renderer/editor/openers.ts";
import { ImageMentions, removeMention } from "#renderer/files/mention-menu.tsx";
import { imagePicker } from "#renderer/images/image-picker.tsx";
import { ImageTiles } from "#renderer/images/image-tiles.tsx";
import { imageFiles } from "#renderer/images/images.ts";
import { useImageDrop } from "#renderer/images/use-image-drop.tsx";
import type { ModelSelection } from "#renderer/models/model-choice.ts";
import { ModelPicker as Picker } from "#renderer/models/model-picker.tsx";
import { useStore } from "#renderer/store.ts";

const maxImages = 10;

interface NewMessage {
  text: string;
  imageIds: readonly string[];
  choice: ModelChoice;
}

interface MessageComposerContextValue {
  modelSelection: ModelSelection;
  imageIds: readonly string[];
  canAttachImages: boolean;
  attachImages: (chosenIds: readonly string[]) => void;
  removeImage: (imageId: string) => void;
  canSend: boolean;
  stop: (() => void) | undefined;
  stopStatus: StopStatus;
  sendFailed: boolean;
}

const MessageComposerContext = createContext<MessageComposerContextValue | null>(null);

function useMessageComposer() {
  const composer = use(MessageComposerContext);
  if (!composer) {
    throw new Error("MessageComposer parts must be rendered inside MessageComposer.Root");
  }
  return composer;
}

interface RootProps {
  ref?: Ref<Composer.Handle>;
  draft: Draft;
  modelSelection: ModelSelection;
  onSend?: (message: NewMessage) => Promise<unknown>;
  onStop?: () => Promise<unknown>;
  children: ReactNode;
}

export function Root({ ref, draft, modelSelection, onSend, onStop, children }: RootProps) {
  const { selected } = modelSelection;
  const { status: stopStatus, stop } = useStop(onStop);
  const [sending, setSending] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);
  const message = useStore(draft.text).trim();
  const draftImageIds = useStore(draft.imageIds);
  const knownImages = useStore(imageFiles);
  const canAttachImages =
    onSend !== undefined && selected?.model.capabilities.includes("vision") === true;
  const isKnown = (imageId: string) => knownImages?.some(({ id }) => id === imageId) === true;
  const imageIds = canAttachImages ? draftImageIds.filter(isKnown) : [];
  const canSend =
    (message !== "" || imageIds.length > 0) &&
    selected !== undefined &&
    onSend !== undefined &&
    !sending &&
    !onStop;
  const stopReply = onStop && (() => void stop());

  function addImages(chosenIds: readonly string[]) {
    const kept = draft.imageIds.get().filter(isKnown);
    draft.imageIds.set([...new Set([...kept, ...chosenIds])].slice(0, maxImages));
  }

  function attachImages(chosenIds: readonly string[]) {
    const fresh = chosenIds.filter((id) => !imageIds.includes(id));
    if (imageIds.length + fresh.length > maxImages) {
      toasts.add({ title: `You can attach up to ${maxImages} images` });
    }
    addImages(chosenIds);
  }

  function attachMention(image: NamedFile, trigger: Trigger) {
    trigger.replace(removeMention);
    attachImages([image.id]);
  }

  function removeImage(imageId: string) {
    draft.imageIds.set(draft.imageIds.get().filter((id) => id !== imageId));
  }

  async function send() {
    if (!canSend) return;
    const sentImageIds = imageIds;
    draft.text.set("");
    draft.imageIds.set([]);
    setSending(true);
    setSendFailed(false);
    try {
      await onSend({ text: message, imageIds: sentImageIds, choice: selected.choice });
    } catch {
      returnToDraft(draft.text, message);
      addImages(sentImageIds);
      setSendFailed(true);
    } finally {
      setSending(false);
    }
  }

  return (
    <MessageComposerContext
      value={{
        modelSelection,
        imageIds,
        canAttachImages,
        attachImages,
        removeImage,
        canSend,
        stop: stopReply,
        stopStatus,
        sendFailed,
      }}
    >
      <ImageMentions value={canAttachImages ? attachMention : null}>
        <Composer.Root
          ref={ref}
          draft={draft.text}
          onSubmit={() => void send()}
          onEscape={stopReply}
        >
          {children}
        </Composer.Root>
      </ImageMentions>
    </MessageComposerContext>
  );
}

export function Form({ children }: { children: ReactNode }) {
  const { canAttachImages, attachImages } = useMessageComposer();
  const { dropProps, overlay } = useImageDrop((added) => attachImages(added.map(({ id }) => id)));

  return (
    <Composer.Form {...(canAttachImages && dropProps)}>
      {children}
      {canAttachImages && overlay}
    </Composer.Form>
  );
}

export function Images() {
  const { imageIds, removeImage } = useMessageComposer();
  return (
    <ImageTiles imageIds={imageIds} label="Attached images" isNumbered onRemove={removeImage} />
  );
}

export function AttachImages() {
  const { canAttachImages, attachImages } = useMessageComposer();
  if (!canAttachImages) return null;

  return (
    <TooltipButton
      label="Attach images"
      className="mr-auto"
      onClick={() =>
        imagePicker.openWithPayload({
          title: "Attach an image",
          action: "Attach",
          onPick: ({ id }) => attachImages([id]),
        })
      }
    >
      <HugeiconsIcon icon={ImageAdd02Icon} />
    </TooltipButton>
  );
}

export function Editor({ autoFocus }: { autoFocus?: boolean }) {
  return (
    <Composer.Editor
      autoFocus={autoFocus}
      label="Message"
      placeholder={`Write a message, type ${mentionOpener} to mention a file…`}
    />
  );
}

export function ModelPicker() {
  const { modelSelection } = useMessageComposer();
  const { editor } = useComposer();

  return (
    <Picker
      modelSelection={modelSelection}
      getFinalFocus={() => editor.current?.getElement() ?? null}
    />
  );
}

export function Send() {
  const { canSend, stop, stopStatus } = useMessageComposer();
  const { keepTyping } = useComposer();
  const isStopping = stopStatus === "stopping";

  if (!stop) {
    return (
      <TooltipButton type="submit" label="Send" shortcut={enterShortcut} disabled={!canSend}>
        <HugeiconsIcon icon={ArrowUp02Icon} />
      </TooltipButton>
    );
  }

  return (
    <TooltipButton
      label={isStopping ? "Stopping…" : "Stop"}
      shortcut={escapeShortcut}
      disabled={isStopping}
      variant="danger"
      className="bg-danger/15"
      onClick={() => keepTyping(stop)}
    >
      <HugeiconsIcon icon={StopIcon} className="fill-current" />
    </TooltipButton>
  );
}

export function Errors() {
  const { sendFailed, stopStatus } = useMessageComposer();

  return (
    <>
      {sendFailed && <ErrorMessage>Couldn’t send your message. Try again.</ErrorMessage>}
      {stopStatus === "failed" && <ErrorMessage>Couldn’t stop the reply. Try again.</ErrorMessage>}
    </>
  );
}

function ErrorMessage({ children }: { children: string }) {
  return (
    <p role="alert" className="mt-2 px-chat-gutter text-danger">
      {children}
    </p>
  );
}
