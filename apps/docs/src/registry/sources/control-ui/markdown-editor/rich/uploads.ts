import type { Editor } from "@tiptap/core";
import type { Node as ProseMirrorNode } from "@tiptap/pm/model";
import type { MarkdownUploadPlaceholders } from "../engine";

function imageUploads(document: ProseMirrorNode) {
  const found: { id: string; position: number }[] = [];
  document.descendants((node, position) => {
    if (node.type.name === "imageUpload") found.push({ id: String(node.attrs.id), position });
  });
  return found;
}

const findImageUpload = (document: ProseMirrorNode, id: string) => imageUploads(document).find((upload) => upload.id === id)?.position;

/** Each pending upload is an `imageUpload` node that serializes to nothing until its image replaces it outside the history. */
export function createRichUploads(editor: Editor): MarkdownUploadPlaceholders {
  return {
    insert(id, label, at) {
      // Safari, iOS and Android report the focus at once, and the editor drops uploads that have no placeholder yet
      editor.commands.insertContentAt(at ?? editor.state.selection.to, { type: "imageUpload", attrs: { id, label } });
      editor.commands.focus();
    },
    complete(id, image) {
      const position = findImageUpload(editor.state.doc, id);
      const { image: imageType, paragraph } = editor.schema.nodes;
      if (!imageType || !paragraph) throw new Error("Image uploads require image and paragraph nodes.");
      if (position === undefined) return;
      const node = imageType.create({ src: image.url, alt: image.alt, title: image.title ?? null });
      editor.view.dispatch(
        editor.state.tr.replaceWith(position, position + 1, paragraph.create(null, node)).setMeta("addToHistory", false),
      );
    },
    remove(id) {
      const position = findImageUpload(editor.state.doc, id);
      if (position !== undefined) editor.view.dispatch(editor.state.tr.delete(position, position + 1).setMeta("addToHistory", false));
    },
    ids: () => imageUploads(editor.state.doc).map((upload) => upload.id),
  };
}
