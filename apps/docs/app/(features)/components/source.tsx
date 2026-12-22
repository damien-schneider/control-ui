"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import type { PreviewLayout } from "@/app/(features)/catalog/shared";
import { PreviewFrame } from "@/app/(features)/components/preview-frame";
import type { SourceFile } from "@/app/(features)/model/types";
import { cn } from "@/components/control-ui/lib/cn";
import {
  Code,
  CodeActions,
  CodeContent,
  CodeCopy,
  CodeHeader,
  type CodeHighlight,
  type CodeOverflow,
  CodeTitle,
} from "@/components/control-ui/ui/code";
import { usePageScroll } from "@/components/control-ui/ui/page-layout";
import { ScrollArea } from "@/components/control-ui/ui/scroll-area";
import { Tabs, TabsList, TabsPanel, TabsSurface, TabsTab } from "@/components/control-ui/ui/tabs";
import { Text } from "@/components/control-ui/ui/typography";

export function CodeBlock({ code, lang = "tsx" }: { code: string; lang?: string }) {
  if (!code.includes("\n")) return <CodeSnippet code={code} lang={lang} />;

  return (
    <Code>
      <CodeContent code={code} lang={lang} />
    </Code>
  );
}

export function CodeSnippet({ code, lang = "bash", highlight }: { code: string; lang?: string; highlight?: CodeHighlight }) {
  return (
    <Code overflow="wrap">
      <CodeContent code={code} lang={lang} highlight={highlight} />
    </Code>
  );
}

export function CommandBlock({ label, command }: { label: string; command: string }) {
  return (
    <Code overflow="wrap">
      <CodeHeader>
        <CodeTitle>{label}</CodeTitle>
        <CodeActions>
          <CodeCopy value={command} />
        </CodeActions>
      </CodeHeader>
      <CodeContent code={command} lang="bash" />
    </Code>
  );
}

function sourceFileName(path: string) {
  return path.split("/").at(-1) ?? path;
}

function languageForPath(path: string) {
  const extension = path.split(".").at(-1);

  if (extension === "tsx") return "tsx";
  if (extension === "ts") return "ts";
  if (extension === "jsx") return "jsx";
  if (extension === "js" || extension === "mjs") return "js";
  if (extension === "json") return "json";
  if (extension === "css") return "css";
  if (extension === "md" || extension === "mdx") return "markdown";

  return undefined;
}

export function SourceTabs({ files, overflow }: { files: SourceFile[]; overflow?: CodeOverflow }) {
  const [activePath, setActivePath] = useState(files[0]?.path ?? "");
  const scrollsPage = usePageScroll() === "page";
  const activeFile = files.find((file) => file.path === activePath) ?? files[0];
  const selectedPath = activeFile?.path ?? files[0]?.path ?? "";

  if (!activeFile) return null;

  const connected = files.length > 1 && !scrollsPage;
  const content = (
    <Code overflow={overflow} chrome={connected ? "embedded" : "standalone"}>
      <CodeHeader>
        <CodeTitle>{activeFile.path}</CodeTitle>
        <CodeActions>
          <CodeCopy value={activeFile.code} />
        </CodeActions>
      </CodeHeader>
      <TabsPanel key={activeFile.path} value={activeFile.path}>
        <CodeContent code={activeFile.code} lang={languageForPath(activeFile.path)} />
      </TabsPanel>
    </Code>
  );

  return (
    <Tabs value={selectedPath} onValueChange={setActivePath} className="min-w-0">
      {files.length > 1 ? (
        <ScrollArea lockAxis="y">
          <TabsList
            aria-label="Source files"
            variant={scrollsPage ? "default" : "browser"}
            className={scrollsPage ? "mb-3 w-fit" : "w-full"}
          >
            {files.map((file) => (
              <TabsTab key={file.path} value={file.path}>
                {sourceFileName(file.path)}
                {file.shared ? (
                  <Text size="micro" weight="normal" tone="muted" className="ml-1.5">
                    shared
                  </Text>
                ) : null}
              </TabsTab>
            ))}
          </TabsList>
        </ScrollArea>
      ) : null}
      {files.length > 1 ? <TabsSurface framed={connected}>{content}</TabsSurface> : content}
    </Tabs>
  );
}

export function PreviewTabs({
  anchorId = "preview",
  code,
  children,
  controls,
  previewClassName,
  previewLayout,
  previewDescription,
  previewFramed = true,
}: {
  anchorId?: string | null;
  code: string;
  children: ReactNode;
  controls?: ReactNode;
  previewClassName?: string;
  previewLayout?: PreviewLayout;
  previewDescription?: string;
  previewFramed?: boolean;
}) {
  const [tab, setTab] = useState("preview");
  const [codeVisited, setCodeVisited] = useState(false);
  const scrollsPage = usePageScroll() === "page";
  const showPanelFrame = previewFramed && !scrollsPage;

  return (
    <div id={anchorId ?? undefined} className="mb-8 min-w-0 scroll-mt-20">
      {previewDescription ? (
        <Text as="p" tone="muted" className="mb-3">
          {previewDescription}
        </Text>
      ) : null}
      <Tabs
        value={tab}
        onValueChange={(value) => {
          if (value === "code") setCodeVisited(true);
          setTab(value);
        }}
      >
        <div className={cn("flex flex-wrap items-center gap-x-3 gap-y-2", scrollsPage && "mb-3")}>
          <TabsList variant={scrollsPage ? "default" : "browser"} className={scrollsPage ? "w-fit" : "min-w-0 flex-1"}>
            <TabsTab value="preview">Preview</TabsTab>
            <TabsTab value="code">Code</TabsTab>
          </TabsList>
          <div className="ml-auto flex max-w-full flex-wrap items-center justify-end gap-1.5">
            {controls}
            {tab === "code" ? <CodeCopy value={code} /> : null}
          </div>
        </div>
        <TabsSurface framed={showPanelFrame}>
          <TabsPanel value="preview" keepMounted>
            <div
              className={cn("flex min-h-[280px] items-center justify-center p-[max(--spacing(6),var(--radius-panel))]", previewClassName)}
            >
              <PreviewFrame layout={previewLayout}>{children}</PreviewFrame>
            </div>
          </TabsPanel>
          <TabsPanel value="code" keepMounted={codeVisited}>
            <Code copy={false} chrome={showPanelFrame ? "embedded" : "standalone"}>
              <CodeContent code={code} lang="tsx" />
            </Code>
          </TabsPanel>
        </TabsSurface>
      </Tabs>
    </div>
  );
}
