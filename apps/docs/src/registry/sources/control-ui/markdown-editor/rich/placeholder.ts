import { Extension } from "@tiptap/core";
import type { Node as ProseMirrorNode } from "@tiptap/pm/model";
import { Plugin } from "@tiptap/pm/state";

const isBlank = (node: ProseMirrorNode | null | undefined) => node?.type.name === "paragraph" && node.content.size === 0;

/** Where the empty paragraph after the last block starts. It is a place to type, not content, so it never reaches the Markdown. */
export function placeholderStart(document: ProseMirrorNode): number | null {
  const last = document.lastChild;
  return last && document.childCount > 1 && isBlank(last) ? document.content.size - last.nodeSize : null;
}

/** Content dropped below the placeholder takes its place; left above that content, the placeholder would be saved as a blank paragraph. */
export const DropOverPlaceholder = Extension.create({
  name: "dropOverPlaceholder",
  addProseMirrorPlugins: () => [
    new Plugin({
      appendTransaction(transactions, before, { doc, tr }) {
        const start = transactions.some((transaction) => transaction.getMeta("uiEvent") === "drop") ? placeholderStart(before.doc) : null;
        if (start === null) return null;
        const { pos, deleted } = transactions.reduce(
          (place, { mapping }) => {
            const next = mapping.mapResult(place.pos);
            return { pos: next.pos, deleted: place.deleted || next.deletedAfter };
          },
          { pos: start, deleted: false },
        );
        const placeholder = doc.nodeAt(pos);
        const end = pos + (placeholder?.nodeSize ?? 0);
        return !deleted && isBlank(placeholder) && end < doc.content.size ? tr.delete(pos, end) : null;
      },
    }),
  ],
});
