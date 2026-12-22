"use client";

import { useEffect, useRef, useState } from "react";
import {
  DynamicNotification,
  DynamicNotificationClose,
  DynamicNotificationContent,
  DynamicNotificationGlass,
  DynamicNotificationIndicator,
  DynamicNotificationIsland,
  DynamicNotificationMessage,
  DynamicNotificationPill,
  DynamicNotificationReply,
  DynamicNotificationReplyInput,
  DynamicNotificationReplySubmit,
  DynamicNotificationTitle,
} from "@/components/control-ui/dynamic-notification";
import { Text } from "@/components/control-ui/ui/typography";
import { DynamicNotificationDemoBackdrop, DynamicNotificationDemoButton } from "./dynamic-notification-demo-scene";

const MESSAGES = [
  "It'll be fantastic weather for your upcoming tennis lesson this Sunday.",
  "Here, I found the door code in your messages from Mac.",
  "Your flight to Lisbon checks in at 14:05 — I filled the passport form already.",
  "Reservation moved to 8pm; I let the others know in the group chat.",
];

export function DynamicNotificationGlassExample() {
  const [messageIndex, setMessageIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [lastReply, setLastReply] = useState("");
  let statusMessage = "Tap the island to answer";
  if (loading) statusMessage = "Assistant is thinking…";
  else if (lastReply) statusMessage = `You replied: ${lastReply}`;
  const thinkTimer = useRef(0);

  // simulate model answering: hold the "thinking" blob for ~2.4s, then reveal message
  function think(nextIndex: number) {
    window.clearTimeout(thinkTimer.current);
    setMessageIndex(nextIndex);
    setOpen(true);
    setLoading(true);
    thinkTimer.current = window.setTimeout(() => setLoading(false), 2400);
  }

  useEffect(() => () => window.clearTimeout(thinkTimer.current), []);

  return (
    <div className="w-full max-w-xl">
      <div
        data-dn-scene
        className="relative isolate flex min-h-72 w-full flex-col items-center overflow-hidden rounded-[var(--radius-panel)] border bg-background p-5"
      >
        <DynamicNotificationDemoBackdrop />

        <DynamicNotification
          className="absolute inset-x-5 top-4 z-10"
          variant="glass"
          open={open}
          loading={loading}
          onOpenChange={(next) => setOpen(next)}
          onReply={({ value, clear }) => {
            setLastReply(value);
            clear();
            think((messageIndex + 1) % MESSAGES.length);
          }}
        >
          <DynamicNotificationIsland>
            <DynamicNotificationGlass />
            <DynamicNotificationPill>
              <DynamicNotificationIndicator />
              Assistant
            </DynamicNotificationPill>
            <DynamicNotificationContent>
              <div className="flex items-center">
                <DynamicNotificationTitle>Assistant</DynamicNotificationTitle>
                <DynamicNotificationClose />
              </div>
              <DynamicNotificationMessage>{MESSAGES[messageIndex % MESSAGES.length] ?? ""}</DynamicNotificationMessage>
              <DynamicNotificationReply>
                <DynamicNotificationReplyInput placeholder="Answer…" />
                <DynamicNotificationReplySubmit />
              </DynamicNotificationReply>
            </DynamicNotificationContent>
          </DynamicNotificationIsland>
        </DynamicNotification>

        <div className="relative z-10 mt-auto flex w-full items-center justify-between gap-2">
          <DynamicNotificationDemoButton onClick={() => think((messageIndex + 1) % MESSAGES.length)}>
            Send a notification
          </DynamicNotificationDemoButton>
          <div className="min-w-0 text-white/75">
            <Text as="p" size="caption" className="text-end wrap-break-word">
              {statusMessage}
            </Text>
          </div>
        </div>
      </div>
    </div>
  );
}
