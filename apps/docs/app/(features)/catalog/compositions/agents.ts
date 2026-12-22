import { content, example, part } from "./types";

export const agentsCompositions = {
  email: [
    example(
      "Email layout",
      part(
        "EmailLayout",
        part("EmailHeader", part("EmailLogo"), part("EmailBrowserLink")),
        part(
          "EmailSection",
          part("EmailHeading"),
          part("EmailText", part("EmailLink"), part("EmailInlineCode")),
          part("EmailPanel", part("EmailDetailRow"), part("EmailDivider")),
          part("EmailBulletList"),
          part("EmailOneTimeCode"),
          part("EmailMarkdown"),
          part("EmailCodeBlock"),
          part("EmailButton"),
        ),
        part("EmailColumns", part("Img"), part("EmailSection")),
      ),
      "Img comes from React Email. EmailColumns stacks its columns on narrow screens.",
    ),
    example(
      "Footer",
      part(
        "EmailFooter",
        part("EmailSocialLinks", part("EmailMutedLink")),
        part("EmailFooterLinks"),
        part("EmailCaption"),
        part("EmailAddress"),
        part("EmailUnsubscribe"),
        part("EmailFooterLegal"),
      ),
      "EmailUnsubscribe belongs to marketing sends; transactional messages keep the sender identity and address only.",
    ),
  ],
  "chat-message": [
    example(
      "Editable message",
      part(
        "ChatMessage",
        part("ChatMessageRow", part("ChatMessageBody", part("ChatMessageEditable", content("value={text} onSave={saveMessage}")))),
      ),
      "ChatMessageEditable owns the plain-text draft and defaults to Copy/Edit actions. Edit toggles the message into edit mode in place: the bubble keeps its size and the read-mode actions give their row to Cancel and Save. The host persists onSave; rejection keeps the draft for retry. Escape cancels, Ctrl/Cmd+Enter saves, and Enter inserts a newline. Optional children customize the read-mode ActionBar, for example a ChatMessageTime beside the actions.",
    ),
    example(
      "Message with actions",
      part(
        "ChatMessage",
        part(
          "ChatMessageRow",
          part("ChatMessageAvatar"),
          part(
            "ChatMessageBody",
            part("ChatMessageHeader"),
            part("ChatMessageContent", content("message content")),
            part("ChatMessagePending"),
            part("ChatMessageActions", part("ActionBar")),
          ),
        ),
      ),
    ),
    example(
      "Team message",
      part(
        "ChatMessage",
        content('from="participant" layout="flat"'),
        part(
          "ChatMessageRow",
          part("ChatMessageAvatar", content("Avatar, or ChatMessageTime on a continuation")),
          part(
            "ChatMessageBody",
            part("ChatMessageHeader", part("ChatMessageAuthor"), part("ChatMessageTime")),
            part("ChatMessageContent", content("message content")),
            part("ChatMessageFooter"),
            part("ChatMessageReactions", part("ChatMessageReaction")),
            part("ChatMessageReplySummary"),
            part("ChatMessageReplies"),
          ),
          part("ChatMessageActions", part("ActionBar")),
        ),
      ),
    ),
    example("Typing indicator", part("ChatTypingIndicator", content("who is typing"))),
  ],
  "chat-composer": [
    example(
      "Anatomy",
      part(
        "ChatComposer",
        part(
          "ChatComposerShell",
          part("ChatComposerAccent"),
          part("ChatComposerHeader"),
          part("ChatComposerTextarea"),
          part("ChatComposerToolbar", part("ChatComposerTools"), part("ChatComposerSubmit")),
          part("ChatComposerFooter"),
        ),
      ),
    ),
  ],
  "chat-composer-attachment": [
    example(
      "Attachment rail",
      part(
        "ChatComposerAttachments",
        part(
          "ChatComposerAttachment",
          part("ChatComposerAttachmentPreview"),
          part("ChatComposerAttachmentContent", part("ChatComposerAttachmentTitle"), part("ChatComposerAttachmentDescription")),
          part("ChatComposerAttachmentRemove"),
          part("ChatComposerAttachmentProgress"),
        ),
      ),
    ),
    example(
      "File intake",
      part(
        "Dropzone",
        part("DropzoneInput"),
        part("DropzoneArea", part("ChatComposer", part("ChatComposerShell", content("composer anatomy"), part("DropzoneOverlay")))),
      ),
      "The area carries drop and paste, so a screenshot pasted into the composer and a file dropped on it reach the same policy as the file dialog. Open that dialog from the toolbar with the dropzone's open(). Inside the shell, the overlay takes the shell's radius, and each fileRejections entry renders as an error attachment dismissed with removeRejection().",
    ),
  ],
  "user-ask": [
    example(
      "Anatomy",
      part(
        "UserAsk",
        part("UserAskHeader", part("UserAskTitle"), part("UserAskPagination")),
        part(
          "UserAskQuestion",
          part("UserAskOption", part("UserAskOptionLabel"), part("UserAskOptionDescription")),
          part("UserAskOptionInput"),
        ),
        part("UserAskFooter", part("UserAskDismiss"), part("UserAskSubmit")),
      ),
    ),
  ],
  "tool-approval": [
    example(
      "Anatomy",
      part(
        "ToolApproval",
        part(
          "ToolApprovalBody",
          part(
            "ToolApprovalHeader",
            part("ToolApprovalIcon"),
            part("ToolApprovalTitle"),
            part("ToolApprovalRisk"),
            part("ToolApprovalStatus"),
          ),
          part("ToolApprovalDescription"),
          part("ToolApprovalPreview", part("ToolApprovalField")),
        ),
        part("ToolApprovalFooter", part("ToolApprovalDeny"), part("ToolApprovalApprove")),
      ),
    ),
  ],
  "task-list": [
    example(
      "Expandable task progress",
      part(
        "TaskList",
        part("TaskListTrigger", part("TaskListIndicator"), part("TaskListProgress"), part("TaskListLabel")),
        part("TaskListContent", part("TaskListItem", part("TaskListIndicator"))),
      ),
      "Trigger and item children can be omitted to use their built-in content.",
    ),
  ],
  "audio-device-select": [
    example(
      "Device selector with preview",
      part(
        "AudioDeviceSelect",
        part("AudioDeviceSelectTrigger", part("AudioDeviceSelectValue")),
        part("AudioDeviceSelectContent", part("AudioDeviceSelectItem")),
        part("AudioDeviceSelectPreview", part("AudioVisualizer")),
        part("AudioDeviceSelectStatus"),
        part("AudioDeviceSelectPermission"),
      ),
      "Omit children to use the built-in selector, status, and permission controls. Supply a device list and keep its selected id when a device disconnects.",
    ),
  ],
  "audio-recorder": [
    example(
      "Anatomy",
      part(
        "AudioRecorder",
        part("AudioRecorderTrigger"),
        part("AudioRecorderStatus"),
        part("AudioRecorderVisualizer"),
        part("AudioRecorderDuration"),
        part("AudioRecorderCancel"),
        part("AudioRecorderSubmit"),
      ),
    ),
  ],
  "audio-visualizer": [
    example(
      "Levels-driven visualizer",
      part("AudioVisualizer"),
      "Waveform and line envelope alternatives read amplitude history. Frequency bars read spectrum bands and add alignment, mirroring, idle, and loading options. Each alternative has its own install and import.",
    ),
  ],
  "dynamic-notification": [
    example(
      "Notification with liquid backdrop",
      part(
        "DynamicNotification",
        part(
          "DynamicNotificationIsland",
          part("DynamicNotificationLiquid"),
          part("DynamicNotificationPill", part("DynamicNotificationIndicator")),
          part(
            "DynamicNotificationContent",
            part("DynamicNotificationTitle"),
            part("DynamicNotificationClose"),
            part("DynamicNotificationMessage"),
            part("DynamicNotificationReply", part("DynamicNotificationReplyInput"), part("DynamicNotificationReplySubmit")),
          ),
        ),
      ),
    ),
    example(
      "Glass backdrop alternative",
      part(
        "DynamicNotification",
        part(
          "DynamicNotificationIsland",
          part("DynamicNotificationGlass"),
          part("DynamicNotificationPill", part("DynamicNotificationIndicator")),
          part("DynamicNotificationContent", part("DynamicNotificationMessage")),
        ),
      ),
      "Use Glass or Liquid as the backdrop; omit both for the CSS surface.",
    ),
  ],
  activity: [
    example("Static activity", part("Activity", part("ActivityRow", part("ActivityIcon"), part("ActivityTitle"), part("ActivityStatus")))),
    example(
      "Collapsible activity",
      part(
        "Activity",
        part("ActivityTrigger", part("ActivityIcon"), part("ActivityTitle"), part("ActivityStatus")),
        part(
          "ActivityContent",
          part("Timeline"),
          part("SourceBadge"),
          part("ActivityDetail", part("ActivityDetailLabel"), part("ActivityDetailContent")),
        ),
      ),
    ),
  ],
  "transcript-divider": [example("Run boundary", part("TranscriptDivider", part("TranscriptDividerLabel")))],
  context: [
    example(
      "Context inspector",
      part(
        "Context",
        part("ContextTrigger"),
        part(
          "ContextContent",
          part("ContextHeader", part("ContextTitle"), part("ContextDescription"), part("ContextClose")),
          part("ContextBody", part("ContextSummary"), part("ContextGraph"), part("ContextLegend", part("ContextLegendItem"))),
        ),
      ),
      "Omitting children uses the built-in trigger and content. Add a header when composing a custom inspector; ContextBody scrolls under it. ContextLegend derives one row per segment; pass ContextLegendItem children to write the rows yourself.",
    ),
  ],
  "inline-citation": [
    example(
      "Source preview and navigation",
      part(
        "InlineCitation",
        part("InlineCitationTrigger", part("InlineCitationFavicons"), part("InlineCitationLabel")),
        part(
          "InlineCitationContent",
          part("InlineCitationNavigation", part("InlineCitationPrevious"), part("InlineCitationNext"), part("InlineCitationPosition")),
          part("InlineCitationSource"),
        ),
      ),
      "These are also the built-in parts when children are omitted.",
    ),
  ],
  "source-badge": [
    example(
      "Linked source",
      part("SourceBadge", part("SourceFavicon")),
      "The badge supplies its favicon automatically; SourceFavicon can also be used independently.",
    ),
  ],
  "action-bar": [
    example("Anatomy", part("ActionBar", part("ActionBarCopy"), part("ActionBarItem"), part("ActionBarEdit"), part("ActionBarMeta"))),
  ],
  "inline-attachment": [
    example(
      "Attachment with actions",
      part(
        "InlineAttachment",
        part("InlineAttachmentMedia"),
        part("InlineAttachmentContent", part("InlineAttachmentTitle"), part("InlineAttachmentDescription")),
        part("InlineAttachmentActions", part("InlineAttachmentAction")),
      ),
    ),
  ],
  "markdown-editor": [
    example(
      "Markdown composition",
      part(
        "MarkdownEditor",
        part("MarkdownEditorToolbar"),
        part("MarkdownEditorContent"),
        part("MarkdownEditorSuggestions"),
        part("MarkdownEditorUploads"),
      ),
      "Markdown strings stay application-owned. Both alternatives share these parts. Content includes block drag handles (Alt+ArrowUp/ArrowDown also moves blocks) and table grips for moving, aligning, inserting, and deleting rows and columns. Suggestions adds slash commands and accepts people with persistent profile URLs; mentions save as Markdown links. Supply onUploadImage to enable image paste and drop. isUrlAllowed changes which link and image URLs stay editable (a file-based editor can accept relative links). Rich text renders a TipTap document and normalizes the Markdown it saves. Live preview edits the Markdown text itself, so what you type is what you save. Pass extensions to add editor extensions after the built-in set: TipTap extensions for Rich text, CodeMirror extensions for Live preview, where each table cell gets them too. Both props are read once, when the editor mounts.",
    ),
    example(
      "Selection bubble menu",
      part("MarkdownEditor", part("MarkdownEditorContent"), part("MarkdownEditorBubbleMenu"), part("MarkdownEditorSuggestions")),
      "Use MarkdownEditorBubbleMenu instead of, or alongside, MarkdownEditorToolbar. It appears above non-empty text selections outside code blocks and reuses the toolbar's text style, mark, and link controls; pass children to append custom controls.",
    ),
  ],
  "markdown-block": [
    example(
      "Anatomy",
      part(
        "MarkdownBlock",
        part("MarkdownBlockHeader", part("MarkdownBlockTitle"), part("MarkdownBlockCopy")),
        part("MarkdownBlockContent"),
      ),
    ),
  ],
  "chat-layout": [
    example(
      "Conversation and composer",
      part(
        "ChatLayout",
        part(
          "ChatThread",
          part(
            "ChatTurn",
            part("ChatMessage"),
            part("Activity", part("ActivityTrigger", part("ActivityTitle")), part("ActivityContent", content("reasoning content"))),
          ),
          part("ChatThreadScrollButton"),
          part("ChatComposer"),
        ),
      ),
    ),
    example(
      "Channel header",
      part(
        "ChatLayout",
        part(
          "ChatLayoutHeader",
          content("leading trigger"),
          part("ChatLayoutTitle"),
          part("ChatLayoutDescription"),
          part("ChatLayoutActions"),
        ),
        part("ChatThread"),
      ),
    ),
  ],
  "chat-workspace": [
    example(
      "Floating or pinned chat",
      part(
        "ChatWorkspace",
        part("ChatWorkspaceMain", content("page content"), part("ChatWorkspaceInset")),
        part(
          "ChatWorkspacePanel",
          part(
            "ChatLayout",
            part(
              "ChatLayoutHeader",
              part("ChatWorkspaceExpandToggle"),
              part("ChatLayoutTitle"),
              part("ChatLayoutActions", part("ChatWorkspaceDockToggle")),
            ),
            part("ChatWorkspaceCollapsible", part("ChatThread")),
            part("ChatComposer"),
          ),
          part("ChatWorkspaceResizeHandle"),
        ),
      ),
    ),
  ],
  "thread-rail": [
    example(
      "Anatomy",
      part(
        "ThreadRail",
        part(
          "ThreadRailItem",
          part("ThreadRailLine"),
          part(
            "ThreadRailPopover",
            part("ThreadRailTitle"),
            part("ThreadRailSummary"),
            part("ThreadRailFooter", part("ThreadRailFile", part("ThreadRailFileIcon")), part("ThreadRailMore")),
          ),
        ),
      ),
    ),
  ],
} as const;
