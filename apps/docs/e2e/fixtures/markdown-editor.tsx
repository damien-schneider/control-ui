import { type ReactNode, useState } from "react";
import { createRoot } from "react-dom/client";
import { DiscussionComment, DiscussionComposer } from "@/components/control-ui/blocks/discussion";
import { ChatComposer, ChatComposerShell, useChatComposerContext } from "@/components/control-ui/chat-composer";
import { ChatComposerEditor } from "@/components/control-ui/chat-composer-editor";
import { mentionExtension } from "@/components/control-ui/chat-composer-editor/extensions/mention";
import { SendAurora } from "@/components/control-ui/extensions/send-aurora";
import { useDropzone } from "@/components/control-ui/hooks/use-dropzone";
import { MarkdownEditor, MarkdownEditorContent } from "@/components/control-ui/markdown-editor";
import { MarkdownEditorToolbar } from "@/components/control-ui/markdown-editor/toolbar";
import type { MarkdownImageUploader } from "@/components/control-ui/markdown-editor/uploads";
import type { ControlUiSkin } from "@/components/control-ui/skin";
import { SkinProvider } from "@/components/control-ui/skin-provider";
import { MarkdownEditorBubbleMenuExample } from "@/src/registry/examples/markdown-editor";

function Fixture() {
  const [draft, setDraft] = useState(() => new URLSearchParams(location.search).get("draft") ?? "");
  const [saved, setSaved] = useState("");
  const [editing, setEditing] = useState(false);
  const [failPost, setFailPost] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const uploadImage: MarkdownImageUploader = async (file, { signal, onProgress }) => {
    onProgress(25);
    const response = await fetch(`/upload?name=${encodeURIComponent(file.name)}`, { method: "POST", body: file, signal });
    if (!response.ok) throw new Error("Upload unavailable");
    const url = await response.text();
    onProgress(100);
    return { url, alt: file.name };
  };
  return (
    <main style={{ maxWidth: 700, margin: "40px auto" }}>
      <h1>Feedback</h1>
      <DiscussionComposer
        label="Comment"
        format="markdown"
        value={draft}
        onValueChange={setDraft}
        onUploadImage={uploadImage}
        disabled={disabled}
        mentions={[
          { id: "alex", label: "Alex Morgan", href: "/people/alex" },
          { id: "sam", label: "Sam Rivera", href: "/people/sam" },
        ]}
        submitLabel={editing ? "Save" : "Post"}
        onSubmit={async ({ value, clear }) => {
          if (failPost) throw new Error("Post unavailable");
          setSaved(value);
          setEditing(false);
          clear();
        }}
      />
      <output aria-label="Markdown value">{draft}</output>
      <button
        type="button"
        onClick={() => {
          setDraft(saved);
          setEditing(true);
        }}
      >
        Edit saved comment
      </button>
      <button type="button" onClick={() => setFailPost(!failPost)}>
        Toggle post failure
      </button>
      <button type="button" onClick={() => setDraft("<details><summary>More</summary>Preserve me</details>")}>
        Load HTML source
      </button>
      <button type="button" onClick={() => setDraft("External **update**")}>
        Load external value
      </button>
      <button type="button" onClick={() => setDraft("")}>
        Clear draft
      </button>
      <button type="button" onClick={() => setDisabled(!disabled)}>
        Toggle disabled
      </button>
      <button type="button" onClick={() => setDraft("## First\n\nSecond paragraph\n\n- [ ] Third task")}>
        Load blocks
      </button>
      <button
        type="button"
        onClick={() =>
          setDraft(
            "| Need | Start with | Decision |\n| --- | --- | --- |\n| Launch | Framer | Connect proof |\n| Demo | Vectors | Return to UI |\n| Film | Analytics | Several proofs |",
          )
        }
      >
        Load table
      </button>
      <button type="button" onClick={() => setDraft(Array.from({ length: 200 }, (_, index) => `- [ ] Task ${index + 1}`).join("\n"))}>
        Load long task list
      </button>
      <DiscussionComment author="Tester" sentAt="2026-10-04T10:00:00Z" timeLabel="Now" markdown={saved} />
    </main>
  );
}

const notes = "| a | b | c |\n| --- | --- | --- |\n| 1 | 2 | 3 |";

/** Reports the editor status through an inline handler and has no image uploader. */
function PlainEditor() {
  const [statuses, setStatuses] = useState(0);
  const [listening, setListening] = useState(true);
  return (
    <>
      <MarkdownEditor defaultValue={notes} onStatusChange={listening ? () => setStatuses((count) => count + 1) : undefined}>
        <MarkdownEditorToolbar id="format-bar" className="px-6" />
        <MarkdownEditorContent label="Notes" />
      </MarkdownEditor>
      <output aria-label="Status reports">{statuses}</output>
      <button type="button" onClick={() => setListening(!listening)}>
        Toggle status handler
      </button>
    </>
  );
}

/** An editor without an uploader, inside an area that takes files itself. */
function EditorInDropzone() {
  const { value, getRootProps } = useDropzone();
  return (
    <div {...getRootProps()}>
      <MarkdownEditor>
        <MarkdownEditorContent label="Notes" />
      </MarkdownEditor>
      <output aria-label="Dropped files">{value.map((file) => file.name).join()}</output>
    </div>
  );
}

const people = [{ id: "sam", label: "Sam", kind: "user" }];

function AutocorrectedComposer() {
  const [value, setValue] = useState("");
  return (
    <>
      <ChatComposer value={value} onValueChange={(next) => setValue(next.replace("--", "—"))} onSubmit={() => {}}>
        <ChatComposerShell>
          <ChatComposerEditor
            data-testid="composer-editor"
            aria-label="Message"
            aria-invalid={value.length > 12}
            extensions={[mentionExtension({ triggers: [{ char: "@", items: people }], className: "w-96" })]}
          />
          <InsertLines />
        </ChatComposerShell>
      </ChatComposer>
      <output aria-label="Message value">{value}</output>
    </>
  );
}

function InsertLines() {
  const { insertText } = useChatComposerContext();
  return (
    <button type="button" onClick={() => insertText("one\ntwo")}>
      Insert two lines
    </button>
  );
}

function Aurora() {
  const [sent, setSent] = useState(0);
  return (
    <>
      <SendAurora sendCount={sent} data-testid="aurora" className="h-20" />
      <button type="button" onClick={() => setSent(sent + 1)}>
        Send
      </button>
    </>
  );
}

const countedSkin: ControlUiSkin = {
  icons: {
    check: () => {
      performance.mark("checkbox-draw");
      return <svg aria-hidden="true" />;
    },
    bold: () => {
      performance.mark("toolbar-draw");
      return <svg aria-hidden="true" />;
    },
  },
};
const finishedTasks = Array.from({ length: 60 }, (_, index) => `- [x] Task ${index + 1}`).join("\n");

/** Marks the timeline each time React draws a checkbox or the toolbar. */
function CountedEditor() {
  return (
    <SkinProvider skin={countedSkin}>
      <MarkdownEditor defaultValue={finishedTasks}>
        <MarkdownEditorToolbar />
        <MarkdownEditorContent label="Notes" />
      </MarkdownEditor>
    </SkinProvider>
  );
}

const root = document.getElementById("root");
const examples: Record<string, ReactNode> = {
  "bubble-menu": <MarkdownEditorBubbleMenuExample />,
  plain: <PlainEditor />,
  dropzone: <EditorInDropzone />,
  counted: <CountedEditor />,
  composer: <AutocorrectedComposer />,
  aurora: <Aurora />,
};
const example = new URLSearchParams(location.search).get("example");
if (root) createRoot(root).render(example ? examples[example] : <Fixture />);
