"use client";

import { MastraReactProvider, useChat } from "@mastra/react";
import { MessageFactory, type MessageRoleRendererProps, type MessageRoleRenderers } from "@mastra/react/ui";
import { type ReactNode, useState } from "react";
import { ActionBar, ActionBarCopy } from "@/components/control-ui/action-bar";
import { Activity, ActivityContent, ActivityIcon, ActivityTitle, ActivityTrigger } from "@/components/control-ui/activity";
import { ChatBlock } from "@/components/control-ui/blocks/chat";
import {
  ChatComposer,
  ChatComposerFooter,
  ChatComposerShell,
  ChatComposerSubmit,
  ChatComposerToolbar,
  ChatComposerTools,
} from "@/components/control-ui/chat-composer";
import { ChatComposerEditor } from "@/components/control-ui/chat-composer-editor";
import { mentionExtension } from "@/components/control-ui/chat-composer-editor/extensions/mention";
import { ChatTurn } from "@/components/control-ui/chat-layout";
import {
  ChatMessage,
  ChatMessageBody,
  ChatMessageContent,
  ChatMessageEditable,
  ChatMessageRow,
} from "@/components/control-ui/chat-message";
import type { ChatComposerSubmitPayload } from "@/components/control-ui/hooks/use-chat-composer";
import type { ChatState } from "@/components/control-ui/hooks/use-chat-message";
import type { TriggerConfig, TriggerMenuItemData } from "@/components/control-ui/hooks/use-trigger-menu";
import {
  InlineAttachment,
  InlineAttachmentContent,
  InlineAttachmentMedia,
  InlineAttachmentTitle,
} from "@/components/control-ui/inline-attachment";
import {
  MarkdownBlock,
  MarkdownBlockContent,
  MarkdownBlockCopy,
  MarkdownBlockHeader,
  MarkdownBlockTitle,
} from "@/components/control-ui/markdown-block";
import { Button } from "@/components/control-ui/ui/button";
import { CHAT_PREVIEW_AGENT_ID } from "@/mastra/chat-preview-contract";
import { assistantCopy, assistantLead, noteMarkdown, userPrompt } from "../shared";

const slashCommands: TriggerMenuItemData[] = [
  { id: "summarize", label: "summarize", description: "Condense the thread", icon: "✦" },
  { id: "translate", label: "translate", description: "To another language", icon: "🌐" },
  { id: "rewrite", label: "rewrite", description: "Improve the tone", icon: "✎" },
];

const mentionSources: TriggerMenuItemData[] = [
  { id: "notion", label: "Notion", kind: "connector", description: "Connector", icon: "◈", keywords: ["docs", "wiki"] },
  { id: "sam", label: "Sam", kind: "user", description: "Teammate", icon: "🧑" },
  { id: "spec", label: "spec.md", kind: "file", description: "File", icon: "📄", keywords: ["doc"] },
];

const composerTriggers: TriggerConfig[] = [
  { char: "/", items: slashCommands, insert: "none" },
  { char: "@", items: mentionSources },
];

const editorExtensions = [mentionExtension({ triggers: composerTriggers, side: "top" })];

export function ChatExample() {
  return (
    <MastraReactProvider apiPrefix="/api/mastra">
      <MastraChatPreview />
    </MastraReactProvider>
  );
}

function renderMastraTurn(from: "user" | "assistant", children: ReactNode, state: ChatState = "idle") {
  return (
    <ChatTurn from={from}>
      <ChatMessage from={from} density="compact" state={state}>
        <ChatMessageRow>
          <ChatMessageBody className={from === "assistant" ? "max-w-full flex-1" : undefined}>
            <ChatMessageContent>{children}</ChatMessageContent>
          </ChatMessageBody>
        </ChatMessageRow>
      </ChatMessage>
    </ChatTurn>
  );
}

const renderUserTurn = ({ children }: MessageRoleRendererProps) => renderMastraTurn("user", children);
const renderSignalTurn = ({ children }: MessageRoleRendererProps) => renderMastraTurn("assistant", children);
const renderNothing = () => null;

function mastraMessageRoles(streamingMessageId: string | undefined): MessageRoleRenderers {
  const renderAssistantTurn = ({ children, message }: MessageRoleRendererProps) =>
    renderMastraTurn("assistant", children, message.id === streamingMessageId ? "streaming" : "idle");
  return { User: renderUserTurn, Assistant: renderAssistantTurn, System: renderNothing, Signal: renderSignalTurn };
}

function PreviewConversation() {
  const [prompt, setPrompt] = useState(userPrompt);
  return (
    <>
      <ChatTurn from="user">
        <div className="flex w-[min(70%,24rem)] flex-col items-end gap-2">
          <InlineAttachment name="handwritten-note.jpeg">
            <InlineAttachmentMedia />
            <InlineAttachmentContent>
              <InlineAttachmentTitle />
            </InlineAttachmentContent>
          </InlineAttachment>
          <ChatMessage from="user" density="compact">
            <ChatMessageRow>
              <ChatMessageBody className="max-w-full">
                <ChatMessageEditable value={prompt} onSave={setPrompt} />
              </ChatMessageBody>
            </ChatMessageRow>
          </ChatMessage>
        </div>
      </ChatTurn>

      <ChatTurn from="assistant">
        <Activity kind="reasoning" state="success">
          <ActivityTrigger>
            <ActivityIcon />
            <ActivityTitle>Thought for 2 seconds</ActivityTitle>
          </ActivityTrigger>
          <ActivityContent>
            Read the attachment, grouped the notes by topic, and marked the handwriting that needs a second look.
          </ActivityContent>
        </Activity>
        <ChatMessage from="assistant" density="compact">
          <ChatMessageRow>
            <ChatMessageBody className="max-w-full flex-1">
              <ChatMessageContent>
                <p>{assistantLead}</p>
                <MarkdownBlock code={noteMarkdown}>
                  <MarkdownBlockHeader>
                    <MarkdownBlockTitle />
                    <MarkdownBlockCopy />
                  </MarkdownBlockHeader>
                  <MarkdownBlockContent />
                </MarkdownBlock>
              </ChatMessageContent>
            </ChatMessageBody>
          </ChatMessageRow>
        </ChatMessage>
        <ActionBar label="Response actions" copyValue={assistantCopy}>
          <ActionBarCopy />
        </ActionBar>
      </ChatTurn>
    </>
  );
}

function MastraChatPreview() {
  const [inputValue, setInputValue] = useState("");
  const [sendError, setSendError] = useState<string>();
  const { cancelRun, isRunning, messages, sendMessage } = useChat({ agentId: CHAT_PREVIEW_AGENT_ID });
  const latestMessage = messages.at(-1);
  const streamingMessageId = isRunning && latestMessage?.role === "assistant" ? latestMessage.id : undefined;
  const messageRoles = mastraMessageRoles(streamingMessageId);

  async function submitMessage({ value, clear }: ChatComposerSubmitPayload) {
    setSendError(undefined);
    clear();
    try {
      await sendMessage({ message: value });
    } catch (error) {
      setInputValue(value);
      setSendError(error instanceof Error ? error.message : "The response failed. Try sending your message again.");
    }
  }

  return (
    <div>
      <ChatBlock
        className="h-[min(640px,75dvh)] min-h-96"
        composer={
          <ChatComposer
            density="compact"
            state={isRunning ? "submitting" : "idle"}
            value={inputValue}
            onValueChange={setInputValue}
            onSubmit={submitMessage}
          >
            <ChatComposerShell>
              <ChatComposerEditor placeholder="Ask the assistant… type / or @" extensions={editorExtensions} />
              <ChatComposerToolbar>
                <ChatComposerTools>
                  <Button
                    type="button"
                    variant="ghost"
                    size="xs"
                    disabled={isRunning}
                    onClick={() => setInputValue("Summarize this note in three bullets.")}
                  >
                    Summarize note
                  </Button>
                </ChatComposerTools>
                <ChatComposerSubmit onStop={cancelRun}>Send</ChatComposerSubmit>
              </ChatComposerToolbar>
              {sendError ? <ChatComposerFooter role="alert">{sendError}</ChatComposerFooter> : null}
            </ChatComposerShell>
          </ChatComposer>
        }
      >
        <PreviewConversation />
        {messages.map((message) => (
          <MessageFactory
            key={message.id}
            message={message}
            roles={messageRoles}
            Text={({ text }) => <span>{text}</span>}
            fallback={(part) => <span>Unsupported preview part: {part.type}</span>}
          />
        ))}
      </ChatBlock>
    </div>
  );
}
