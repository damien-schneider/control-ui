"use client";

import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { createContext, useContext } from "react";
import type { MarkdownBlockKnobStyle } from "@/components/control-ui/knob-contracts/markdown-block-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { CodeCopy, type CodeCopyProps } from "@/components/control-ui/ui/code";
import { Markdown } from "@/components/control-ui/ui/markdown";
import { ScrollArea } from "@/components/control-ui/ui/scroll-area";

const MarkdownBlockContext = createContext<string | null>(null);

function useMarkdownBlockContext() {
  const code = useContext(MarkdownBlockContext);
  if (code === null) throw new Error("MarkdownBlock compound components must be rendered inside <MarkdownBlock>.");
  return code;
}

export type MarkdownBlockProps = Omit<ComponentProps<"figure">, "style"> & {
  code: string;
  style?: CSSProperties & MarkdownBlockKnobStyle;
};

export function MarkdownBlock({ code, className, children, ...props }: MarkdownBlockProps) {
  return (
    <MarkdownBlockContext.Provider value={code}>
      <figure
        data-control-ui="markdown-block"
        data-control-family="markdown-block"
        data-slot="root"
        data-surface="panel"
        className={cn("cui-markdown-block overflow-hidden", className)}
        {...props}
      >
        {children}
      </figure>
    </MarkdownBlockContext.Provider>
  );
}

export type MarkdownBlockHeaderProps = Omit<ComponentProps<"figcaption">, "style"> & {
  style?: CSSProperties & MarkdownBlockKnobStyle;
};

export function MarkdownBlockHeader({ className, ...props }: MarkdownBlockHeaderProps) {
  return (
    <figcaption
      data-control-ui="markdown-block"
      data-control-family="markdown-block"
      data-slot="header"
      className={cn("cui-markdown-block flex items-center justify-between", className)}
      {...props}
    />
  );
}

export type MarkdownBlockTitleProps = Omit<ComponentProps<"div">, "style"> & {
  /** Decorative glyph before the title. Pass `null` to drop it. */
  icon?: ReactNode;
  style?: CSSProperties & MarkdownBlockKnobStyle;
};

export function MarkdownBlockTitle({ icon = "MD", children = "Markdown", className, ...props }: MarkdownBlockTitleProps) {
  return (
    <div
      data-control-ui="markdown-block"
      data-control-family="markdown-block"
      data-slot="title"
      className={cn("cui-markdown-block flex min-w-0 items-center", className)}
      {...props}
    >
      {icon === null ? null : (
        <span
          aria-hidden="true"
          data-control-ui="markdown-block"
          data-control-family="markdown-block"
          data-slot="title-icon"
          className="cui-markdown-block flex items-center justify-center"
        >
          {icon}
        </span>
      )}
      <span className="truncate" title={typeof children === "string" ? children : undefined}>
        {children}
      </span>
    </div>
  );
}

export type MarkdownBlockCopyProps = Omit<CodeCopyProps, "value">;

// IS CodeCopy, so markdown block's copy and a code block's copy can never drift
export function MarkdownBlockCopy({ "aria-label": ariaLabel = "Copy markdown", ...props }: MarkdownBlockCopyProps) {
  const code = useMarkdownBlockContext();
  return <CodeCopy value={code} aria-label={ariaLabel} {...props} />;
}

export type MarkdownBlockContentProps = ComponentProps<"div"> & {
  /** Height at which the content starts to scroll. */
  maxHeight?: string;
  style?: CSSProperties & MarkdownBlockKnobStyle;
};

export function MarkdownBlockContent({ children, className, maxHeight = "420px", ...props }: MarkdownBlockContentProps) {
  const code = useMarkdownBlockContext();

  return (
    // Markdown scrolls its own wide tables and code; other content may need the sideways scroll itself
    <ScrollArea lockAxis={children === undefined || children === null ? "x" : undefined} maxHeight={maxHeight}>
      <div
        data-control-ui="markdown-block"
        data-control-family="markdown-block"
        data-slot="content"
        className={cn("cui-markdown-block", className)}
        {...props}
      >
        {children ?? <Markdown content={code} />}
      </div>
    </ScrollArea>
  );
}
