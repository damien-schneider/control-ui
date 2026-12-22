"use client";

import { type ComponentProps, type CSSProperties, useEffect, useEffectEvent, useMemo, useRef, useState } from "react";
import type { MarkdownEditorKnobStyle } from "@/components/control-ui/knob-contracts/markdown-editor-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { isFilePaste } from "@/components/control-ui/lib/file-paste";
import { useMergedRefs } from "@/components/control-ui/lib/merge-refs";
import {
  defaultMarkdownEditorLabels,
  MarkdownEditorContext,
  type MarkdownEditorLabels,
  MarkdownSourceContext,
  MarkdownTaskSettingsContext,
  useEngineSnapshot,
} from "./context";
import type { MarkdownEditorEngine } from "./engine";
import { type MarkdownImageUploader, useImageUploads } from "./uploads";
import { type MarkdownUrlPolicy, persistentUrlPolicy } from "./url-policy";

export type MarkdownEditorStatus = { isEmpty: boolean; hasPendingUploads: boolean };
export type MarkdownEditorRootProps = Omit<ComponentProps<"div">, "defaultValue" | "onChange" | "style"> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (markdown: string) => void;
  disabled?: boolean;
  /** Shows the content without letting it change; the Markdown source stays viewable. */
  readOnly?: boolean;
  /** Replaces any of the editor's built-in strings, for every part at once. */
  labels?: Partial<MarkdownEditorLabels>;
  onUploadImage?: MarkdownImageUploader;
  maxImageBytes?: number;
  /** Hears the current status on mount, or once a handler is given later, then every change. */
  onStatusChange?: (status: MarkdownEditorStatus) => void;
  /** Which link and image URLs the editor keeps; defaults to URLs that survive a reload. Read once, when the editor mounts. */
  isUrlAllowed?: MarkdownUrlPolicy;
  style?: CSSProperties & MarkdownEditorKnobStyle;
};

export type MarkdownEditorContentProps = Omit<ComponentProps<"div">, "children"> & {
  label: string;
  placeholder?: string;
  autoFocus?: boolean;
};

const filesOf = (transfer: DataTransfer | null) => Array.from(transfer?.files ?? []);

export function MarkdownEditorRoot({
  engine,
  value,
  defaultValue = "",
  onValueChange,
  disabled = false,
  readOnly = false,
  labels: labelOverrides,
  onUploadImage,
  maxImageBytes = 10 * 1024 * 1024,
  onStatusChange,
  isUrlAllowed = persistentUrlPolicy,
  children,
  className,
  ref,
  ...props
}: MarkdownEditorRootProps & { engine: MarkdownEditorEngine | null }) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const markdown = value ?? internalValue;
  const [sourceMode, setSourceMode] = useState(false);
  const [sourceEdit, setSourceEdit] = useState<string | null>(null);
  const emitted = useRef(markdown);
  const root = useRef<HTMLDivElement>(null);
  const labels = useMemo(() => ({ ...defaultMarkdownEditorLabels, ...labelOverrides }), [labelOverrides]);
  const { taskItem } = labels;
  const taskSettings = useMemo(() => ({ disabled, readOnly, taskItem }), [disabled, readOnly, taskItem]);
  const snapshot = useEngineSnapshot(engine);
  const writable = !disabled && !readOnly;
  // Deleting the last unsupported tag must not swap the textarea for the rich view under the caret
  const source = sourceMode || snapshot.sourceRequired || sourceEdit === markdown;
  const editable = engine !== null && writable && !(source && engine.sourceView === "textarea");
  const { cancelAll, ...imageUploads } = useImageUploads(engine, onUploadImage, maxImageBytes, isUrlAllowed, labels);

  function setMarkdown(next: string) {
    emitted.current = next;
    setInternalValue(next);
    onValueChange?.(next);
  }

  function setSource(next: boolean) {
    setSourceMode(next);
    setSourceEdit(null);
  }

  function editSource(next: string) {
    setSourceEdit(source ? next : null);
    setMarkdown(next);
  }

  function upload(files: File[], position?: number) {
    if (writable) imageUploads.upload(files, position);
  }

  const emit = useEffectEvent((next: string) => {
    setSourceEdit(null);
    setMarkdown(next);
  });
  const uploadFiles = useEffectEvent(upload);
  const cancelUploads = useEffectEvent(cancelAll);

  useEffect(() => engine?.onChange(emit), [engine]);

  useEffect(() => {
    engine?.setEditable(writable);
  }, [engine, writable]);

  useEffect(() => {
    if (!engine) return;
    if (emitted.current !== markdown) {
      emitted.current = markdown;
      setSourceEdit(null);
      cancelUploads();
    }
    engine.setMarkdown(markdown);
  }, [engine, markdown]);

  const canUpload = Boolean(onUploadImage);
  useEffect(() => {
    if (!engine || !canUpload) return;
    const element = engine.element;
    function paste(event: ClipboardEvent) {
      const files = filesOf(event.clipboardData);
      if (files.length === 0 || !isFilePaste(event.clipboardData)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      uploadFiles(files);
    }
    function drop(event: DragEvent) {
      const files = filesOf(event.dataTransfer);
      if (files.length === 0) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      uploadFiles(files, engine?.positionAt({ x: event.clientX, y: event.clientY }) ?? undefined);
    }
    element.addEventListener("paste", paste, true);
    element.addEventListener("drop", drop, true);
    return () => {
      element.removeEventListener("paste", paste, true);
      element.removeEventListener("drop", drop, true);
    };
  }, [engine, canUpload]);

  useEffect(() => {
    const view = root.current?.ownerDocument.defaultView;
    // the last stop for a file nobody took: left alone, the browser opens it in place of the page and the draft is gone
    function keepPage(event: DragEvent) {
      const inside = root.current !== null && event.composedPath().includes(root.current);
      if (inside && event.dataTransfer?.types.includes("Files")) event.preventDefault();
    }
    // without a cancelled dragover the page never hears about the drop
    view?.addEventListener("dragover", keepPage);
    view?.addEventListener("drop", keepPage);
    return () => {
      view?.removeEventListener("dragover", keepPage);
      view?.removeEventListener("drop", keepPage);
    };
  }, []);

  const isEmpty = engine ? snapshot.isEmpty : markdown.trim() === "";
  const hasPendingUploads = imageUploads.uploads.length > 0;
  const hasStatusHandler = onStatusChange !== undefined;
  const reportStatus = useEffectEvent((status: MarkdownEditorStatus) => onStatusChange?.(status));
  useEffect(() => {
    if (hasStatusHandler) reportStatus({ isEmpty, hasPendingUploads });
  }, [hasStatusHandler, isEmpty, hasPendingUploads]);

  return (
    <MarkdownEditorContext
      value={{
        engine,
        disabled,
        readOnly,
        editable,
        labels,
        source,
        sourceRequired: snapshot.sourceRequired,
        setSource,
        canUpload,
        isUrlAllowed,
        ...imageUploads,
        upload,
      }}
    >
      <div
        ref={useMergedRefs(root, ref)}
        data-control-ui="markdown-editor"
        data-control-family="markdown-editor"
        data-slot="root"
        data-disabled={disabled ? "" : undefined}
        data-readonly={readOnly ? "" : undefined}
        className={cn("cui-markdown-editor min-w-0", className)}
        {...props}
      >
        <MarkdownSourceContext value={{ markdown, setMarkdown: editSource }}>
          <MarkdownTaskSettingsContext value={taskSettings}>{children}</MarkdownTaskSettingsContext>
        </MarkdownSourceContext>
      </div>
    </MarkdownEditorContext>
  );
}
