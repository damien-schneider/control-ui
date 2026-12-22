"use client";

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/control-ui/ui/resizable";
// variant="hover" keeps divider off screen until pointer or keyboard focus reaches it, then fades in a
// gradient line running from --cui-resizable-handle-hover-background (--cui-resizable-handle-active-background while dragging)
// to transparent — calm option when permanent hairline would compete with content it separates. Track thickness
// matches variant="solid", so nothing shifts.
import { Text } from "@/components/control-ui/ui/typography";

function Pane({ label, hint }: { label: string; hint?: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-1 px-3 text-center">
      <Text weight="medium">{label}</Text>
      {hint ? (
        <Text size="caption" tone="muted">
          {hint}
        </Text>
      ) : null}
    </div>
  );
}

export function PrimitiveResizableHoverHandleExample() {
  return (
    <div className="h-72 w-full max-w-2xl">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel defaultSize="30%" minSize="18%">
          <Pane label="Files" hint="Hover the divider to reveal it" />
        </ResizablePanel>
        <ResizableHandle variant="hover" />
        <ResizablePanel defaultSize="70%">
          <ResizablePanelGroup orientation="vertical" variant="nested">
            <ResizablePanel defaultSize="62%">
              <Pane label="Editor" />
            </ResizablePanel>
            <ResizableHandle variant="hover" withHandle />
            <ResizablePanel defaultSize="38%" minSize="18%">
              <Pane label="Terminal" hint="The grip fades in with the line" />
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
