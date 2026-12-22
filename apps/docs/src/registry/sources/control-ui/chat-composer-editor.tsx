"use client";

import { baseKeymap, splitBlock } from "prosemirror-commands";
import { history, redo, undo } from "prosemirror-history";
import { keymap } from "prosemirror-keymap";
import type { Node as ProseMirrorNode } from "prosemirror-model";
import { EditorState, Plugin, Selection } from "prosemirror-state";
import { EditorView } from "prosemirror-view";
import { useEffect, useMemo, useRef, useState } from "react";

import { useChatComposerContext, useChatComposerMessageRef } from "@/components/control-ui/chat-composer";
import type { ChatComposerSubmitPayload } from "@/components/control-ui/hooks/use-chat-composer";
import { cn } from "@/components/control-ui/lib/cn";
import { isFilePaste } from "@/components/control-ui/lib/file-paste";
import { MESSAGE_GHOST_INHERIT, spawnExitGhost } from "./chat-composer-editor/ghost";
import { createEditorSchema } from "./chat-composer-editor/schema";
import { docFromText, serializeDoc, serializeSlice, sliceFromText } from "./chat-composer-editor/serialize";
import type { ChatComposerEditorApi, ChatComposerEditorProps } from "./chat-composer-editor/types";

function releaseFileDrag(_view: EditorView, event: DragEvent) {
  return event.dataTransfer ? Array.from(event.dataTransfer.types).includes("Files") : false;
}

/** ProseMirror claims every drag and paste over the editor. A transfer it cannot insert is not editor input, so it has to reach the surrounding drop zone with its default intact. */
const fileTransferPassthrough = {
  dragenter: releaseFileDrag,
  dragover: releaseFileDrag,
  drop: releaseFileDrag,
  paste: (_view: EditorView, event: ClipboardEvent) => isFilePaste(event.clipboardData),
};

/** Keeps the caret as far from the end as it was, so a value the application trims or fills in while someone types does not send it to the start. */
function replaceDocument({ doc: previous, selection, schema, plugins }: EditorState, doc: ProseMirrorNode) {
  const caret = Math.max(0, doc.content.size - (previous.content.size - selection.head));
  return EditorState.create({ schema, doc, plugins, selection: Selection.near(doc.resolve(caret), -1) });
}

export function ChatComposerEditor({
  className,
  placeholder,
  style,
  extensions = [],
  "aria-label": ariaLabel = "Message",
  "aria-labelledby": ariaLabelledby,
  "aria-describedby": ariaDescribedby,
  "aria-invalid": ariaInvalid,
  ...props
}: ChatComposerEditorProps) {
  const input = useChatComposerContext();
  const messageRef = useChatComposerMessageRef();

  const mountRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const inputRef = useRef(input);
  useEffect(() => {
    inputRef.current = input;
  }, [input]);
  const lastSerialized = useRef(input.value);
  const [mounted, setMounted] = useState(false);
  const [hostAria, setHostAria] = useState<Readonly<Record<string, string>>>({});

  const { isDisabled, isLocked } = input;
  const hostAttributes = useMemo<Record<string, string>>(
    () => ({
      role: "textbox",
      "aria-multiline": "true",
      ...(ariaLabelledby ? { "aria-labelledby": ariaLabelledby } : { "aria-label": ariaLabel }),
      ...(ariaDescribedby ? { "aria-describedby": ariaDescribedby } : {}),
      ...(ariaInvalid ? { "aria-invalid": String(ariaInvalid) } : {}),
      ...(placeholder ? { "aria-placeholder": placeholder } : {}),
      ...(isDisabled ? { "aria-disabled": "true" } : {}),
      ...(isLocked ? { "aria-readonly": "true", "aria-busy": "true" } : {}),
      ...hostAria,
    }),
    [ariaLabel, ariaLabelledby, ariaDescribedby, ariaInvalid, placeholder, isDisabled, isLocked, hostAria],
  );
  const hostAttributesRef = useRef(hostAttributes);

  const listenersRef = useRef(new Set<() => void>());
  const keyHandlersRef = useRef(new Set<(event: KeyboardEvent) => boolean>());
  const [api] = useState<ChatComposerEditorApi>(() => ({
    getView: () => viewRef.current,
    subscribe: (listener) => {
      listenersRef.current.add(listener);
      return () => {
        listenersRef.current.delete(listener);
      };
    },
    registerKeyHandler: (handler) => {
      keyHandlersRef.current.add(handler);
      return () => {
        keyHandlersRef.current.delete(handler);
      };
    },
    setHostAria,
  }));
  const [initialExtensions] = useState(extensions);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const exts = initialExtensions;
    const schema = createEditorSchema(exts);

    const extensionKeymap: Record<string, (typeof baseKeymap)[string]> = {};
    for (const extension of exts) Object.assign(extensionKeymap, extension.keymap?.(schema) ?? {});
    const extensionPlugins = exts.flatMap((extension) => extension.plugins?.(schema, api) ?? []);
    const submitMessage = (editorState: EditorState) => {
      const extra: Partial<ChatComposerSubmitPayload> = {};
      for (const extension of exts) Object.assign(extra, extension.submitPayload?.(editorState.doc) ?? {});
      inputRef.current.submit(extra);
      return true;
    };
    const submitOnEnter = (editorState: EditorState) => inputRef.current.submitKey === "enter" && submitMessage(editorState);

    const state = EditorState.create({
      schema,
      doc: docFromText(schema, inputRef.current.value),
      plugins: [
        new Plugin({
          props: {
            handleKeyDown: (_view, event) => {
              for (const handler of keyHandlersRef.current) if (handler(event)) return true;
              return false;
            },
            handleDOMEvents: fileTransferPassthrough,
            // Foreign markup parses with whitespace collapsed, so a <br> line break becomes a space; its plain-text flavor keeps every line.
            handlePaste: (editorView, event) => {
              const html = event.clipboardData?.getData("text/html");
              const text = event.clipboardData?.getData("text/plain");
              if (!html || !text || html.includes("data-pm-slice")) return false;
              editorView.dispatch(
                editorView.state.tr
                  .replaceSelection(sliceFromText(schema, text))
                  .scrollIntoView()
                  .setMeta("paste", true)
                  .setMeta("uiEvent", "paste"),
              );
              return true;
            },
            clipboardTextParser: (text) => sliceFromText(schema, text),
            clipboardTextSerializer: serializeSlice,
          },
          filterTransaction: (transaction) => !transaction.docChanged || !inputRef.current.isLocked,
        }),
        ...extensionPlugins,
        history(),
        keymap(extensionKeymap),
        keymap({
          "Mod-z": undo,
          "Mod-y": redo,
          "Shift-Mod-z": redo,
          "Shift-Enter": splitBlock,
          Enter: submitOnEnter,
          "Mod-Enter": submitMessage,
        }),
        keymap(baseKeymap),
      ],
    });
    const view = new EditorView(mount, {
      state,
      editable: () => !inputRef.current.isDisabled,
      attributes: () => hostAttributesRef.current,
      dispatchTransaction(transaction) {
        const next = view.state.apply(transaction);
        view.updateState(next);
        if (transaction.docChanged) {
          const text = serializeDoc(next.doc);
          lastSerialized.current = text;
          inputRef.current.setValue(text);
        }
        for (const listener of listenersRef.current) listener();
      },
    });
    viewRef.current = view;
    if (messageRef) messageRef.current = view.dom;
    setMounted(true);
    return () => {
      view.destroy();
      viewRef.current = null;
      if (messageRef) messageRef.current = null;
    };
  }, [api, initialExtensions, messageRef]);

  const { registerInsertionTarget } = input;
  useEffect(
    () =>
      registerInsertionTarget((text) => {
        const view = viewRef.current;
        if (!view) return;
        view.dispatch(view.state.tr.replaceSelection(sliceFromText(view.state.schema, text)).scrollIntoView());
        view.focus();
      }),
    [registerInsertionTarget],
  );

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    if (input.value === lastSerialized.current) return;
    if (input.value === "" && lastSerialized.current !== "" && view.dom instanceof HTMLElement) {
      spawnExitGhost(view.dom, MESSAGE_GHOST_INHERIT);
    }
    lastSerialized.current = input.value;
    view.updateState(replaceDocument(view.state, docFromText(view.state.schema, input.value)));
  }, [input.value]);

  useEffect(() => {
    hostAttributesRef.current = hostAttributes;
    viewRef.current?.setProps({});
  }, [hostAttributes]);

  return (
    <div
      data-control-ui="chat-composer-editor"
      data-control-family="chat-composer"
      data-slot="editor-root"
      style={style}
      className={cn("cui-chat-composer relative", className)}
      {...props}
    >
      {input.value === "" && placeholder ? (
        <div
          aria-hidden="true"
          data-control-ui="chat-composer-editor"
          data-control-family="chat-composer"
          className="cui-chat-composer"
          data-slot="placeholder"
        >
          {placeholder}
        </div>
      ) : null}
      <div
        ref={mountRef}
        data-control-ui="chat-composer-editor"
        data-control-family="chat-composer"
        data-slot="editor"
        className={cn("cui-chat-composer", mounted ? undefined : "hidden")}
      />
      {mounted ? null : (
        <textarea
          data-control-ui="chat-composer-editor"
          data-control-family="chat-composer"
          className="cui-chat-composer"
          data-slot="fallback"
          aria-label={ariaLabelledby ? undefined : ariaLabel}
          aria-labelledby={ariaLabelledby}
          aria-describedby={ariaDescribedby}
          aria-invalid={ariaInvalid}
          defaultValue={input.value}
          readOnly
          disabled={input.isDisabled}
          rows={2}
          placeholder={placeholder}
        />
      )}
      {mounted
        ? initialExtensions.map((extension) => (extension.Overlay ? <extension.Overlay key={extension.name} editor={api} /> : null))
        : null}
    </div>
  );
}
