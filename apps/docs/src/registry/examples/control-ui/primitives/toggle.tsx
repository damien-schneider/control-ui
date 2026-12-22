"use client";

import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { Toggle, ToggleGroup } from "@/components/control-ui/ui/toggle";
import { Text } from "@/components/control-ui/ui/typography";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <Text size="caption" weight="medium" tone="muted">
        {label}
      </Text>
      {children}
    </div>
  );
}

export function PrimitiveToggleExample() {
  const [pinned, setPinned] = useState(false);
  const [format, setFormat] = useState<string[]>(["bold"]);
  const [view, setView] = useState<string[]>(["grid"]);

  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Row label="Single toggle">
        <Toggle pressed={pinned} onPressedChange={setPinned}>
          {pinned ? "Pinned" : "Pin"}
        </Toggle>
      </Row>

      <Row label="Multi-select group">
        <ToggleGroup multiple value={format} onValueChange={setFormat} aria-label="Text formatting">
          <Toggle value="bold" iconOnly aria-label="Bold">
            <BoldIcon />
          </Toggle>
          <Toggle value="italic" iconOnly aria-label="Italic">
            <ItalicIcon />
          </Toggle>
          <Toggle value="underline" iconOnly aria-label="Underline">
            <UnderlineIcon />
          </Toggle>
        </ToggleGroup>
      </Row>

      <Row label="Single-select group">
        <ToggleGroup value={view} onValueChange={setView} aria-label="View mode">
          <Toggle value="grid">Grid</Toggle>
          <Toggle value="list">List</Toggle>
          <Toggle value="board">Board</Toggle>
        </ToggleGroup>
      </Row>

      <Row label="Disabled">
        <Toggle pressed disabled>
          Locked
        </Toggle>
      </Row>
    </div>
  );
}
