"use client";

import { CornerDownRightIcon } from "lucide-react";
import { type ComponentProps, lazy, type ReactNode, Suspense, useState } from "react";
import {
  ChatComposer,
  ChatComposerShell,
  ChatComposerSubmit,
  ChatComposerTextarea,
  ChatComposerToolbar,
} from "@/components/control-ui/chat-composer";
import {
  ChatMessage,
  ChatMessageActions,
  ChatMessageAuthor,
  ChatMessageAvatar,
  ChatMessageBody,
  ChatMessageContent,
  ChatMessageFooter,
  ChatMessageHeader,
  ChatMessageReplies,
  ChatMessageRow,
  ChatMessageTime,
} from "@/components/control-ui/chat-message";
import type { MarkdownEditorStatus } from "@/components/control-ui/markdown-editor";
import { MarkdownEditorRoot } from "@/components/control-ui/markdown-editor/root";
import { MarkdownEditorSourceView } from "@/components/control-ui/markdown-editor/source-view";
import type { MarkdownEditorMention } from "@/components/control-ui/markdown-editor/suggestions";
import { MarkdownEditorToolbar } from "@/components/control-ui/markdown-editor/toolbar";
import type { MarkdownImageUploader } from "@/components/control-ui/markdown-editor/uploads";
import { useSkinIcon } from "@/components/control-ui/skin-provider";
import { Button } from "@/components/control-ui/ui/button";
import { Kbd, KbdGroup } from "@/components/control-ui/ui/kbd";
import { Markdown } from "@/components/control-ui/ui/markdown";
import { Text } from "@/components/control-ui/ui/typography";

const DiscussionMarkdownInput = lazy(() => import("./discussion-markdown-input"));

export type DiscussionComposerProps = Omit<ComponentProps<typeof ChatComposer>, "submitKey" | "children"> & {
  label: string;
  placeholder?: string;
  submitLabel?: ReactNode;
  secondaryAction?: ReactNode;
  hint?: ReactNode;
  submitErrorLabel?: string;
  autoFocus?: boolean;
  format?: "plain" | "markdown";
  onUploadImage?: MarkdownImageUploader;
  mentions?: readonly MarkdownEditorMention[];
};

export function DiscussionComposer({
  label,
  placeholder,
  submitLabel = "Post",
  secondaryAction,
  hint = (
    <>
      <KbdGroup>
        <Kbd>⌘/Ctrl</Kbd>
        <Kbd>Enter</Kbd>
      </KbdGroup>
      <span>to post</span>
    </>
  ),
  submitErrorLabel = "Couldn't post your comment. Please try again.",
  autoFocus,
  format = "plain",
  onUploadImage,
  mentions,
  onSubmit,
  ...props
}: DiscussionComposerProps) {
  const [draft, setDraft] = useState(props.defaultValue ?? "");
  const value = props.value ?? draft;
  const [status, setStatus] = useState<MarkdownEditorStatus>({ isEmpty: false, hasPendingUploads: false });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [standInFocused, setStandInFocused] = useState(false);
  const blocked = format === "markdown" && (status.isEmpty || status.hasPendingUploads);
  return (
    <ChatComposer
      submitKey="mod-enter"
      layout="stacked"
      {...props}
      value={value}
      onValueChange={(next) => {
        setDraft(next);
        props.onValueChange?.(next);
      }}
      state={submitting ? "submitting" : props.state}
      onSubmit={async (payload) => {
        if (blocked || submitting) return;
        setSubmitting(true);
        setError(null);
        try {
          await onSubmit?.({ ...payload, value: format === "markdown" ? value : payload.value });
        } catch (cause) {
          setError(cause instanceof Error ? cause.message : submitErrorLabel);
        } finally {
          setSubmitting(false);
        }
      }}
    >
      <ChatComposerShell>
        {format === "markdown" ? (
          <Suspense
            fallback={
              <MarkdownEditorRoot engine={null} value={value} readOnly>
                <MarkdownEditorToolbar />
                <MarkdownEditorSourceView label={label} placeholder={placeholder} autoFocus={autoFocus} onLeave={setStandInFocused} />
              </MarkdownEditorRoot>
            }
          >
            <DiscussionMarkdownInput
              label={label}
              placeholder={placeholder}
              autoFocus={autoFocus || standInFocused}
              onUploadImage={onUploadImage}
              mentions={mentions}
              onStatusChange={setStatus}
              blocked={blocked}
            />
          </Suspense>
        ) : (
          <ChatComposerTextarea
            aria-label={label}
            placeholder={placeholder}
            autoFocus={autoFocus}
            aria-keyshortcuts="Meta+Enter Control+Enter"
          />
        )}
        {error ? (
          <Text as="p" role="alert" className="mx-3">
            {error}
          </Text>
        ) : null}
        <ChatComposerToolbar>
          <Text size="caption" tone="muted" className="flex min-w-0 items-center gap-1.5">
            {hint}
          </Text>
          <span className="flex items-center gap-2">
            {secondaryAction}
            <ChatComposerSubmit disabled={blocked || submitting}>{submitLabel}</ChatComposerSubmit>
          </span>
        </ChatComposerToolbar>
      </ChatComposerShell>
    </ChatComposer>
  );
}

export type DiscussionCommentProps = Omit<ComponentProps<typeof ChatMessage>, "from" | "layout" | "authorLabel" | "children"> & {
  author: string;
  avatar?: ReactNode;
  sentAt: string;
  timeLabel: ReactNode;
  edited?: boolean;
  editedLabel?: ReactNode;
  children?: ReactNode;
  markdown?: string;
  actions?: ReactNode;
  onReply?: () => void;
  replyLabel?: ReactNode;
  replies?: ReactNode;
  replyComposer?: ReactNode;
};

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
}

export function DiscussionComment({
  author,
  avatar,
  sentAt,
  timeLabel,
  edited = false,
  editedLabel = "(edited)",
  children,
  markdown,
  actions,
  onReply,
  replyLabel = "Reply",
  replies,
  replyComposer,
  ...props
}: DiscussionCommentProps) {
  const ReplyGlyph = useSkinIcon("reply", CornerDownRightIcon);
  const hasReplies = Boolean(replies) || Boolean(replyComposer);

  return (
    <ChatMessage from="participant" layout="flat" authorLabel={author} {...props}>
      <ChatMessageRow>
        <ChatMessageAvatar>{avatar ?? <span aria-hidden="true">{initials(author)}</span>}</ChatMessageAvatar>
        <ChatMessageBody>
          <ChatMessageHeader>
            <ChatMessageAuthor>{author}</ChatMessageAuthor>
            <ChatMessageTime dateTime={sentAt}>{timeLabel}</ChatMessageTime>
            {edited ? <span>{editedLabel}</span> : null}
          </ChatMessageHeader>
          <ChatMessageContent>{markdown !== undefined ? <Markdown content={markdown} mode="static" /> : children}</ChatMessageContent>
          {onReply ? (
            <ChatMessageFooter>
              <Button variant="ghost" size="xs" onClick={onReply} className="-ms-2">
                <ReplyGlyph aria-hidden="true" />
                {replyLabel}
              </Button>
            </ChatMessageFooter>
          ) : null}
          {hasReplies ? (
            <ChatMessageReplies>
              {replies}
              {replyComposer}
            </ChatMessageReplies>
          ) : null}
        </ChatMessageBody>
        {actions ? <ChatMessageActions>{actions}</ChatMessageActions> : null}
      </ChatMessageRow>
    </ChatMessage>
  );
}
