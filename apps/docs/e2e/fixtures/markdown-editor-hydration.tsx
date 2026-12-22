import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server.browser";
import { MarkdownEditor, MarkdownEditorContent } from "@/components/control-ui/markdown-editor";
import {
  MarkdownEditor as LiveMarkdownEditor,
  MarkdownEditorContent as LiveMarkdownEditorContent,
} from "@/components/control-ui/markdown-editor-live";

const editor =
  new URLSearchParams(location.search).get("editor") === "live" ? (
    <LiveMarkdownEditor defaultValue="Hello">
      <LiveMarkdownEditorContent label="Note" />
    </LiveMarkdownEditor>
  ) : (
    <MarkdownEditor defaultValue="Hello">
      <MarkdownEditorContent label="Note" />
    </MarkdownEditor>
  );

const root = document.getElementById("root");
if (!root) throw new Error("Missing fixture root");
root.innerHTML = renderToString(editor);
root.querySelector("textarea")?.focus();
root.dataset.focusedBeforeHydration = document.activeElement?.tagName;
hydrateRoot(root, editor);
