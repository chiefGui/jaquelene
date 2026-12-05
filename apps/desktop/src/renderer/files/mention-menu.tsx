import FilePlusIcon from "@hugeicons-pro/core-stroke-rounded/FilePlusIcon";
import { HugeiconsIcon } from "@hugeicons/react";
import { type Insertion, insertLink, type Trigger } from "@jaquelene/markdown/editor";
import { createContext, useContext, useState } from "react";
import { defaultDocumentName, getDocumentName } from "#bridge/documents.ts";
import { getFileLink, type NamedFile } from "#bridge/files.ts";
import { getImageName } from "#bridge/images.ts";
import { search } from "#bridge/search.ts";
import { createDocument, documents } from "#renderer/documents/documents.ts";
import { EditingDocumentId } from "#renderer/documents/editing-document-id.ts";
import { type Choice, TriggerMenu } from "#renderer/editor/trigger-menu.tsx";
import { entryIcons } from "#renderer/files/entry-look.tsx";
import { imageFiles } from "#renderer/images/images.ts";
import { Thumbnail } from "#renderer/images/thumbnail.tsx";
import { useStore } from "#renderer/store.ts";

export type MentionImage = (image: NamedFile, trigger: Trigger) => void;

export const ImageMentions = createContext<MentionImage | null>(null);

export const removeMention: Insertion = (_state, from, to) => ({ changes: { from, to } });

const documentIcon = <HugeiconsIcon icon={entryIcons.document} />;

export function MentionMenu({ trigger }: { trigger: Trigger }) {
  const [isNaming, setIsNaming] = useState(false);
  const editingId = useContext(EditingDocumentId);
  const mentionImage = useContext(ImageMentions);
  const documentList = useStore(documents) ?? [];
  const imageList = useStore(imageFiles) ?? [];
  const query = trigger.query.trim();

  if (isNaming) {
    const name = query || defaultDocumentName;
    const create: Choice = {
      id: "create",
      label: `Create “${name}”`,
      icon: <HugeiconsIcon icon={FilePlusIcon} />,
      choose: () => trigger.replace(insertLink(name, getFileLink(createDocument(query)))),
    };
    return (
      <TriggerMenu
        trigger={trigger}
        groups={[{ label: "Name the new document", choices: [create] }]}
      />
    );
  }

  const candidates = [
    ...documentList
      .filter(({ id }) => id !== editingId)
      .map((document) => {
        const label = getDocumentName(document);
        return {
          kind: "document" as const,
          id: document.id,
          label,
          choose: () => trigger.replace(insertLink(label, getFileLink(document.id))),
        };
      }),
    ...(mentionImage
      ? imageList.map((image) => ({
          kind: "image" as const,
          id: image.id,
          label: getImageName(image),
          choose: () => mentionImage(image, trigger),
        }))
      : []),
  ];
  const matches = search(candidates, query).map(({ kind, ...choice }): Choice => ({
    ...choice,
    icon: kind === "document" ? documentIcon : <Thumbnail imageId={choice.id} />,
  }));

  const newDocument: Choice = {
    id: "new",
    label: "New document…",
    icon: <HugeiconsIcon icon={FilePlusIcon} />,
    isFallback: true,
    choose: () => setIsNaming(true),
  };
  return (
    <TriggerMenu
      trigger={trigger}
      groups={[{ label: "Files", choices: [...matches, newDocument] }]}
    />
  );
}
