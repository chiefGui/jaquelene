import { MarkdownEditor, type MarkdownEditorHandle } from "@jaquelene/markdown/editor";
import { escapeShortcut } from "@jaquelene/ui/keyboard";
import { ScrollArea } from "@jaquelene/ui/scroll-area";
import { SmoothHeight } from "@jaquelene/ui/smooth-height";
import {
  type ComponentProps,
  type ReactNode,
  type Ref,
  type SubmitEvent,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { ComposerContext, useComposer } from "#renderer/chats/composer/context.ts";
import { renderDocumentChip, useFollowDocumentLink } from "#renderer/documents/document-link.tsx";
import { mentionOpener } from "#renderer/editor/openers.ts";
import { MentionMenu } from "#renderer/files/mention-menu.tsx";
import type { Store } from "#renderer/store.ts";
import { useScopedShortcut } from "#renderer/use-shortcut.ts";

const triggerMenus = { [mentionOpener]: MentionMenu };

export interface Handle {
  focus: () => void;
}

interface RootProps {
  ref?: Ref<Handle>;
  draft: Store<string>;
  onSubmit: () => void;
  onEscape?: () => void;
  children: ReactNode;
}

export function Root({ ref, draft, onSubmit, onEscape, children }: RootProps) {
  const editor = useRef<MarkdownEditorHandle>(null);

  useImperativeHandle(ref, () => ({ focus: () => editor.current?.focus() }), []);

  function keepTyping(action: () => void) {
    editor.current?.focus();
    action();
  }

  const escapeScope = useScopedShortcut<HTMLDivElement>(escapeShortcut, () => {
    if (onEscape) keepTyping(onEscape);
  });

  return (
    <ComposerContext value={{ editor, draft, keepTyping, submit: () => keepTyping(onSubmit) }}>
      <div ref={escapeScope} className="grid">
        {children}
      </div>
    </ComposerContext>
  );
}

function useLastShown(contentKey: string | null, children: ReactNode) {
  const [shown, setShown] = useState({ key: contentKey, children });
  if (contentKey !== null && (shown.key !== contentKey || shown.children !== children)) {
    setShown({ key: contentKey, children });
  }
  return shown;
}

function FadingContent({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={`flex flex-wrap items-center gap-x-3 gap-y-1 transition-opacity duration-150 motion-reduce:transition-none starting:opacity-0 ${className}`}
    >
      {children}
    </div>
  );
}

interface TrayProps {
  contentKey: string | null;
  children: ReactNode;
}

export function Tray({ contentKey, children }: TrayProps) {
  const isOpen = contentKey !== null;
  const shown = useLastShown(contentKey, children);

  return (
    <SmoothHeight
      trigger={contentKey}
      inert={!isOpen}
      className={isOpen ? "mx-chat-gutter -mb-1" : "mx-chat-gutter h-0 overflow-clip"}
    >
      <div className="rounded-t-xl border border-b-0 border-line bg-fill/40 px-3 pt-1.5 pb-2">
        <FadingContent key={shown.key}>{shown.children}</FadingContent>
      </div>
    </SmoothHeight>
  );
}

interface ShellProps {
  contentKey: string | null;
  header: ReactNode;
  children: ReactNode;
}

export function Shell({ contentKey, header, children }: ShellProps) {
  const isOpen = contentKey !== null;
  const shown = useLastShown(contentKey, header);

  return (
    <div
      data-open={isOpen ? "" : undefined}
      className="grid outer-rounded-2xl inset-ring inset-ring-transparent transition-[padding,background-color,box-shadow] duration-200 ease-out motion-reduce:transition-none data-open:bg-sunken data-open:p-1.5 data-open:inset-ring-line [&>form]:transition-[margin,border-radius] [&>form]:duration-200 [&>form]:ease-out motion-reduce:[&>form]:transition-none data-open:[&>form]:mx-0 data-open:[&>form]:inner-rounded-1.5"
    >
      <SmoothHeight
        trigger={contentKey}
        inert={!isOpen}
        className={isOpen ? undefined : "h-0 overflow-clip"}
      >
        <FadingContent
          key={shown.key}
          className={`pb-1.5 [&>*]:inner-rounded-1.5 ${isOpen ? "" : "opacity-0"}`}
        >
          {shown.children}
        </FadingContent>
      </SmoothHeight>
      {children}
    </div>
  );
}

type FormProps = Omit<ComponentProps<"form">, "className" | "onSubmit">;

export function Form({ children, ...props }: FormProps) {
  const { submit } = useComposer();

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    submit();
  }

  return (
    <form
      {...props}
      className="surface-raised relative -mx-px grid gap-2 rounded-2xl p-chat-gutter"
      onSubmit={handleSubmit}
    >
      {children}
    </form>
  );
}

interface EditorProps {
  label: string;
  placeholder?: string;
  autoFocus?: boolean;
}

export function Editor({ label, placeholder, autoFocus }: EditorProps) {
  const { editor, draft, submit } = useComposer();
  const [initialText] = useState(draft.get);
  const followDocumentLink = useFollowDocumentLink();

  useEffect(() => {
    const showDraft = () => editor.current?.setText(draft.get());
    showDraft();
    return draft.subscribe(showDraft);
  }, [editor, draft]);

  return (
    <ScrollArea tabIndex={-1} className="-m-1 max-h-[35dvh]" contentClassName="p-1">
      <MarkdownEditor
        ref={editor}
        autoFocus={autoFocus}
        label={label}
        variant="message"
        className="min-h-12 chat-text"
        placeholder={placeholder}
        triggerMenus={triggerMenus}
        renderLink={renderDocumentChip}
        onFollowLink={followDocumentLink}
        defaultValue={initialText}
        onChange={draft.set}
        onSubmit={submit}
      />
    </ScrollArea>
  );
}

export function Actions({ children }: { children: ReactNode }) {
  return <div className="flex items-center justify-end gap-1">{children}</div>;
}
