"use client";

import { useLayoutEffect, useRef } from "react";
import { cn } from "@/components/control-ui/lib/cn";
import { Textarea } from "@/components/control-ui/ui/textarea";
import { useMarkdownEditor, useMarkdownSource } from "./context";
import type { MarkdownEditorContentProps } from "./root";

export type MarkdownEditorSourceViewProps = MarkdownEditorContentProps & {
  /** Called as the view leaves the page, so the editor that replaces it can take the focus over. */
  onLeave?: (focused: boolean) => void;
};

/** The Markdown as plain text: source mode, and the stand-in before an editor mounts. Editable only in source mode. */
export function MarkdownEditorSourceView({
  label,
  placeholder,
  autoFocus = false,
  onLeave,
  className,
  ...props
}: MarkdownEditorSourceViewProps) {
  const textarea = useRef<HTMLTextAreaElement>(null);
  const { disabled, readOnly, labels, source, sourceRequired } = useMarkdownEditor();
  const { markdown, setMarkdown } = useMarkdownSource();
  useLayoutEffect(() => {
    const element = textarea.current;
    return () => onLeave?.(element !== null && element === document.activeElement);
  }, [onLeave]);

  return (
    <div
      data-control-ui="markdown-editor"
      data-control-family="markdown-editor"
      data-slot="source"
      data-stand-in={source ? undefined : ""}
      className={cn("cui-markdown-editor", className)}
      {...props}
    >
      {sourceRequired ? <p role="status">{labels.sourceRequired}</p> : null}
      <Textarea
        ref={textarea}
        aria-label={label}
        placeholder={placeholder}
        value={markdown}
        disabled={disabled}
        readOnly={readOnly || !source}
        onChange={(event) => setMarkdown(event.target.value)}
        rows={5}
        autoFocus={autoFocus}
        style={{
          "--cui-field-background": "transparent",
          "--cui-field-border-width": "0px",
          "--cui-field-radius": "0px",
          "--cui-field-shadow": "0 0 transparent",
        }}
      />
    </div>
  );
}
