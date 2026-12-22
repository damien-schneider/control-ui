"use client";

// Next bundles every import() a server module makes into the page itself, and the catalog is a server module on every page.
// Behind "use client" each example stays its own chunk, so the catalog must take its loaders from here.

export const loadActionBarExample = () =>
  import("@/src/registry/examples/control-ui/action-bar").then((mod) => ({ default: mod.ActionBarExample }));

export const loadActivityExample = () =>
  import("@/src/registry/examples/control-ui/activity").then((mod) => ({ default: mod.ActivityExample }));

export const loadAgentRunExample = () =>
  import("@/src/registry/examples/control-ui/agent-run/agent-run").then((mod) => ({ default: mod.AgentRunExample }));

export const loadAspectRatioRuntimeExample = () =>
  import("@/src/registry/examples/control-ui/primitives/aspect-ratio").then((mod) => ({ default: mod.AspectRatioRuntimeExample }));

export const loadAudioDeviceSelectExample = () =>
  import("@/src/registry/examples/control-ui/audio-device-select").then((mod) => ({ default: mod.AudioDeviceSelectExample }));

export const loadAudioDeviceSelectStatesExample = () =>
  import("@/src/registry/examples/control-ui/audio-device-select").then((mod) => ({ default: mod.AudioDeviceSelectStatesExample }));

export const loadAudioRecorderExample = () =>
  import("@/src/registry/examples/control-ui/audio-recorder").then((mod) => ({ default: mod.AudioRecorderExample }));

export const loadAudioRecorderLineExample = () =>
  import("@/src/registry/examples/control-ui/audio-recorder-line").then((mod) => ({ default: mod.AudioRecorderLineExample }));

export const loadAudioVisualizerBarExample = () =>
  import("@/src/registry/examples/control-ui/audio-visualizer-bar").then((mod) => ({ default: mod.AudioVisualizerBarExample }));

export const loadAudioVisualizerExample = () =>
  import("@/src/registry/examples/control-ui/audio-visualizer").then((mod) => ({ default: mod.AudioVisualizerExample }));

export const loadAudioVisualizerLineExample = () =>
  import("@/src/registry/examples/control-ui/audio-visualizer-line").then((mod) => ({ default: mod.AudioVisualizerLineExample }));

export const loadChartBarExample = () =>
  import("@/src/registry/examples/control-ui/primitives/chart-cartesian").then((mod) => ({ default: mod.ChartBarExample }));

export const loadChartBarHorizontalExample = () =>
  import("@/src/registry/examples/control-ui/primitives/chart-cartesian").then((mod) => ({ default: mod.ChartBarHorizontalExample }));

export const loadChartDonutExample = () =>
  import("@/src/registry/examples/control-ui/primitives/chart-polar").then((mod) => ({ default: mod.ChartDonutExample }));

export const loadChartHatchedExample = () =>
  import("@/src/registry/examples/control-ui/primitives/chart-showcase").then((mod) => ({ default: mod.ChartHatchedExample }));

export const loadChartLegendExample = () =>
  import("@/src/registry/examples/control-ui/primitives/chart-showcase").then((mod) => ({ default: mod.ChartLegendExample }));

export const loadChartLineExample = () =>
  import("@/src/registry/examples/control-ui/primitives/chart-cartesian").then((mod) => ({ default: mod.ChartLineExample }));

export const loadChartRadialBarExample = () =>
  import("@/src/registry/examples/control-ui/primitives/chart-polar").then((mod) => ({ default: mod.ChartRadialBarExample }));

export const loadChartScatterExample = () =>
  import("@/src/registry/examples/control-ui/primitives/chart-cartesian").then((mod) => ({ default: mod.ChartScatterExample }));

export const loadChartSparklineExample = () =>
  import("@/src/registry/examples/control-ui/primitives/chart-showcase").then((mod) => ({ default: mod.ChartSparklineExample }));

export const loadChartStatesExample = () =>
  import("@/src/registry/examples/control-ui/primitives/chart-showcase").then((mod) => ({ default: mod.ChartStatesExample }));

export const loadChartStatusExample = () =>
  import("@/src/registry/examples/control-ui/primitives/chart-status").then((mod) => ({ default: mod.ChartStatusExample }));

export const loadChatComposerAttachmentExample = () =>
  import("@/src/registry/examples/chat-composer-attachment").then((mod) => ({ default: mod.ChatComposerAttachmentExample }));

export const loadChatComposerExample = () =>
  import("@/src/registry/examples/control-ui/chat-composer").then((mod) => ({ default: mod.ChatComposerExample }));

export const loadChatExample = () => import("@/src/registry/examples/control-ui/chat").then((mod) => ({ default: mod.ChatExample }));

export const loadChatLayoutExample = () =>
  import("@/src/registry/examples/control-ui/chat-layout").then((mod) => ({ default: mod.ChatLayoutExample }));

export const loadChatMessageExample = () =>
  import("@/src/registry/examples/chat-message").then((mod) => ({ default: mod.ChatMessageExample }));

export const loadChatMessageTeamExample = () =>
  import("@/src/registry/examples/control-ui/chat-message-team").then((mod) => ({ default: mod.ChatMessageTeamExample }));

export const loadChatThreadPositionExample = () =>
  import("@/src/registry/examples/control-ui/chat-thread-position").then((mod) => ({ default: mod.ChatThreadPositionExample }));

export const loadChatWorkspaceExample = () =>
  import("@/src/registry/examples/control-ui/chat-workspace").then((mod) => ({ default: mod.ChatWorkspaceExample }));

export const loadCodingAgentExample = () =>
  import("@/src/registry/examples/control-ui/coding-agent").then((mod) => ({ default: mod.CodingAgentExample }));

export const loadContextComposedExample = () =>
  import("@/src/registry/examples/control-ui/context").then((mod) => ({ default: mod.ContextComposedExample }));

export const loadContextExample = () =>
  import("@/src/registry/examples/control-ui/context").then((mod) => ({ default: mod.ContextExample }));

export const loadDesignCanvasExample = () =>
  import("@/src/registry/examples/control-ui/design-canvas").then((mod) => ({ default: mod.DesignCanvasExample }));

export const loadDiscussionExample = () =>
  import("@/src/registry/examples/control-ui/discussion").then((mod) => ({ default: mod.DiscussionExample }));

export const loadDynamicNotificationExample = () =>
  import("@/src/registry/examples/control-ui/dynamic-notification").then((mod) => ({ default: mod.DynamicNotificationExample }));

export const loadDynamicNotificationGlassExample = () =>
  import("@/src/registry/examples/control-ui/dynamic-notification-glass").then((mod) => ({ default: mod.DynamicNotificationGlassExample }));

export const loadDynamicNotificationSurfaceExample = () =>
  import("@/src/registry/examples/control-ui/dynamic-notification-surface").then((mod) => ({
    default: mod.DynamicNotificationSurfaceExample,
  }));

export const loadEmailAnnouncementPreview = () =>
  import("@/src/registry/examples/control-ui/email/preview").then((mod) => ({ default: mod.EmailAnnouncementPreview }));

export const loadEmailEditorialPreview = () =>
  import("@/src/registry/examples/control-ui/email/preview").then((mod) => ({ default: mod.EmailEditorialPreview }));

export const loadEmailInvitationPreview = () =>
  import("@/src/registry/examples/control-ui/email/preview").then((mod) => ({ default: mod.EmailInvitationPreview }));

export const loadEmailNewsletterPreview = () =>
  import("@/src/registry/examples/control-ui/email/preview").then((mod) => ({ default: mod.EmailNewsletterPreview }));

export const loadEmailReceiptPreview = () =>
  import("@/src/registry/examples/control-ui/email/preview").then((mod) => ({ default: mod.EmailReceiptPreview }));

export const loadEmailReleaseNotesPreview = () =>
  import("@/src/registry/examples/control-ui/email/preview").then((mod) => ({ default: mod.EmailReleaseNotesPreview }));

export const loadEmailSummaryPreview = () =>
  import("@/src/registry/examples/control-ui/email/preview").then((mod) => ({ default: mod.EmailSummaryPreview }));

export const loadEmailVerificationPreview = () =>
  import("@/src/registry/examples/control-ui/email/preview").then((mod) => ({ default: mod.EmailVerificationPreview }));

export const loadEmojiReactionsExample = () =>
  import("@/src/registry/examples/control-ui/primitives/emoji-reactions").then((mod) => ({ default: mod.EmojiReactionsExample }));

export const loadFileExplorerExample = () =>
  import("@/src/registry/examples/control-ui/file-explorer").then((mod) => ({ default: mod.FileExplorerExample }));

export const loadFilterBarExample = () =>
  import("@/src/registry/examples/control-ui/filter-bar").then((mod) => ({ default: mod.FilterBarExample }));

export const loadFilterBarInputExample = () =>
  import("@/src/registry/examples/control-ui/filter-bar").then((mod) => ({ default: mod.FilterBarInputExample }));

export const loadFilterBarRemoteExample = () =>
  import("@/src/registry/examples/control-ui/filter-bar-remote").then((mod) => ({ default: mod.FilterBarRemoteExample }));

export const loadFilterBarSavedViewExample = () =>
  import("@/src/registry/examples/control-ui/filter-bar-saved-view").then((mod) => ({ default: mod.FilterBarSavedViewExample }));

export const loadInlineAttachmentExample = () =>
  import("@/src/registry/examples/inline-attachment").then((mod) => ({ default: mod.InlineAttachmentExample }));

export const loadInlineCitationExample = () =>
  import("@/src/registry/examples/control-ui/inline-citation").then((mod) => ({ default: mod.InlineCitationExample }));

export const loadMarkdownBlockExample = () =>
  import("@/src/registry/examples/markdown-block").then((mod) => ({ default: mod.MarkdownBlockExample }));

export const loadMarkdownEditorBubbleMenuExample = () =>
  import("@/src/registry/examples/markdown-editor").then((mod) => ({ default: mod.MarkdownEditorBubbleMenuExample }));

export const loadMarkdownEditorExample = () =>
  import("@/src/registry/examples/markdown-editor").then((mod) => ({ default: mod.MarkdownEditorExample }));

export const loadMarkdownEditorLiveExample = () =>
  import("@/src/registry/examples/markdown-editor-live").then((mod) => ({ default: mod.MarkdownEditorLiveExample }));

export const loadMarkdownEditorReadOnlyExample = () =>
  import("@/src/registry/examples/markdown-editor").then((mod) => ({ default: mod.MarkdownEditorReadOnlyExample }));

export const loadPrimitiveAccordionExample = () =>
  import("@/src/registry/examples/control-ui/primitives/accordion").then((mod) => ({ default: mod.PrimitiveAccordionExample }));

export const loadPrimitiveAlertDialogExample = () =>
  import("@/src/registry/examples/control-ui/primitives/alert-dialog").then((mod) => ({ default: mod.PrimitiveAlertDialogExample }));

export const loadPrimitiveAlertExample = () =>
  import("@/src/registry/examples/control-ui/primitives/alert").then((mod) => ({ default: mod.PrimitiveAlertExample }));

export const loadPrimitiveAppShellCollapsedExample = () =>
  import("@/src/registry/examples/control-ui/primitives/app-shell-collapsed").then((mod) => ({
    default: mod.PrimitiveAppShellCollapsedExample,
  }));

export const loadPrimitiveAppShellCornersExample = () =>
  import("@/src/registry/examples/control-ui/primitives/app-shell-corners").then((mod) => ({
    default: mod.PrimitiveAppShellCornersExample,
  }));

export const loadPrimitiveAppShellExample = () =>
  import("@/src/registry/examples/control-ui/primitives/app-shell").then((mod) => ({ default: mod.PrimitiveAppShellExample }));

export const loadPrimitiveAspectRatioExample = () =>
  import("@/src/registry/examples/control-ui/primitives/aspect-ratio").then((mod) => ({ default: mod.PrimitiveAspectRatioExample }));

export const loadPrimitiveAutocompleteExample = () =>
  import("@/src/registry/examples/control-ui/primitives/autocomplete").then((mod) => ({ default: mod.PrimitiveAutocompleteExample }));

export const loadPrimitiveAutocompleteInputGroupExample = () =>
  import("@/src/registry/examples/control-ui/primitives/autocomplete-input-group").then((mod) => ({
    default: mod.PrimitiveAutocompleteInputGroupExample,
  }));

export const loadPrimitiveAvatarExample = () =>
  import("@/src/registry/examples/control-ui/primitives/avatar").then((mod) => ({ default: mod.PrimitiveAvatarExample }));

export const loadPrimitiveBadgeExample = () =>
  import("@/src/registry/examples/control-ui/primitives/badge").then((mod) => ({ default: mod.PrimitiveBadgeExample }));

export const loadPrimitiveBreadcrumbExample = () =>
  import("@/src/registry/examples/control-ui/primitives/breadcrumb").then((mod) => ({ default: mod.PrimitiveBreadcrumbExample }));

export const loadPrimitiveButtonExample = () =>
  import("@/src/registry/examples/control-ui/primitives/button").then((mod) => ({ default: mod.PrimitiveButtonExample }));

export const loadPrimitiveButtonGroupExample = () =>
  import("@/src/registry/examples/control-ui/primitives/button-group").then((mod) => ({ default: mod.PrimitiveButtonGroupExample }));

export const loadPrimitiveCalendarExample = () =>
  import("@/src/registry/examples/control-ui/primitives/calendar").then((mod) => ({ default: mod.PrimitiveCalendarExample }));

export const loadPrimitiveCardExample = () =>
  import("@/src/registry/examples/control-ui/primitives/card").then((mod) => ({ default: mod.PrimitiveCardExample }));

export const loadPrimitiveChannelStripExample = () =>
  import("@/src/registry/examples/control-ui/primitives/channel-strip").then((mod) => ({ default: mod.PrimitiveChannelStripExample }));

export const loadPrimitiveChartExample = () =>
  import("@/src/registry/examples/control-ui/primitives/chart").then((mod) => ({ default: mod.PrimitiveChartExample }));

export const loadPrimitiveCheckboxExample = () =>
  import("@/src/registry/examples/control-ui/primitives/checkbox").then((mod) => ({ default: mod.PrimitiveCheckboxExample }));

export const loadPrimitiveCheckboxGroupExample = () =>
  import("@/src/registry/examples/control-ui/primitives/checkbox-group").then((mod) => ({ default: mod.PrimitiveCheckboxGroupExample }));

export const loadPrimitiveCodeDiffExample = () =>
  import("@/src/registry/examples/control-ui/primitives/code-diff").then((mod) => ({ default: mod.PrimitiveCodeDiffExample }));

export const loadPrimitiveCodeDiffHeaderlessExample = () =>
  import("@/src/registry/examples/control-ui/primitives/code-diff-headerless").then((mod) => ({
    default: mod.PrimitiveCodeDiffHeaderlessExample,
  }));

export const loadPrimitiveCodeDiffReviewExample = () =>
  import("@/src/registry/examples/control-ui/primitives/code-diff-review").then((mod) => ({ default: mod.PrimitiveCodeDiffReviewExample }));

export const loadPrimitiveCodeEditableExample = () =>
  import("@/src/registry/examples/control-ui/primitives/code-editable").then((mod) => ({ default: mod.PrimitiveCodeEditableExample }));

export const loadPrimitiveCodeExample = () =>
  import("@/src/registry/examples/control-ui/primitives/code").then((mod) => ({ default: mod.PrimitiveCodeExample }));

export const loadPrimitiveCodeHeaderlessExample = () =>
  import("@/src/registry/examples/control-ui/primitives/code-headerless").then((mod) => ({ default: mod.PrimitiveCodeHeaderlessExample }));

export const loadPrimitiveCollapsibleExample = () =>
  import("@/src/registry/examples/control-ui/primitives/collapsible").then((mod) => ({ default: mod.PrimitiveCollapsibleExample }));

export const loadPrimitiveColorPickerExample = () =>
  import("@/src/registry/examples/control-ui/primitives/color-picker").then((mod) => ({ default: mod.PrimitiveColorPickerExample }));

export const loadPrimitiveColorPickerInlineExample = () =>
  import("@/src/registry/examples/control-ui/primitives/color-picker-inline").then((mod) => ({
    default: mod.PrimitiveColorPickerInlineExample,
  }));

export const loadPrimitiveColorPickerStripsExample = () =>
  import("@/src/registry/examples/control-ui/primitives/color-picker-strips").then((mod) => ({
    default: mod.PrimitiveColorPickerStripsExample,
  }));

export const loadPrimitiveColorPickerWheelExample = () =>
  import("@/src/registry/examples/control-ui/primitives/color-picker-wheel").then((mod) => ({
    default: mod.PrimitiveColorPickerWheelExample,
  }));

export const loadPrimitiveComboboxExample = () =>
  import("@/src/registry/examples/control-ui/primitives/combobox").then((mod) => ({ default: mod.PrimitiveComboboxExample }));

export const loadPrimitiveComboboxInputGroupExample = () =>
  import("@/src/registry/examples/control-ui/primitives/combobox-input-group").then((mod) => ({
    default: mod.PrimitiveComboboxInputGroupExample,
  }));

export const loadPrimitiveCommandDescriptionsExample = () =>
  import("@/src/registry/examples/control-ui/primitives/command-descriptions").then((mod) => ({
    default: mod.PrimitiveCommandDescriptionsExample,
  }));

export const loadPrimitiveCommandExample = () =>
  import("@/src/registry/examples/control-ui/primitives/command").then((mod) => ({ default: mod.PrimitiveCommandExample }));

export const loadPrimitiveContextMenuExample = () =>
  import("@/src/registry/examples/control-ui/primitives/context-menu").then((mod) => ({ default: mod.PrimitiveContextMenuExample }));

export const loadPrimitiveControlledStepperExample = () =>
  import("@/src/registry/examples/control-ui/primitives/stepper-controlled").then((mod) => ({
    default: mod.PrimitiveControlledStepperExample,
  }));

export const loadPrimitiveDatePickerExample = () =>
  import("@/src/registry/examples/control-ui/primitives/date-picker").then((mod) => ({ default: mod.PrimitiveDatePickerExample }));

export const loadPrimitiveDialogExample = () =>
  import("@/src/registry/examples/control-ui/primitives/dialog").then((mod) => ({ default: mod.PrimitiveDialogExample }));

export const loadPrimitiveDockablePanelExample = () =>
  import("@/src/registry/examples/control-ui/primitives/dockable-panel").then((mod) => ({ default: mod.PrimitiveDockablePanelExample }));

export const loadPrimitiveDrawerExample = () =>
  import("@/src/registry/examples/control-ui/primitives/drawer").then((mod) => ({ default: mod.PrimitiveDrawerExample }));

export const loadPrimitiveDrawerSidesExample = () =>
  import("@/src/registry/examples/control-ui/primitives/drawer-sides").then((mod) => ({ default: mod.PrimitiveDrawerSidesExample }));

export const loadPrimitiveDropdownMenuExample = () =>
  import("@/src/registry/examples/control-ui/primitives/dropdown-menu").then((mod) => ({ default: mod.PrimitiveDropdownMenuExample }));

export const loadPrimitiveDropzoneCompactExample = () =>
  import("@/src/registry/examples/control-ui/primitives/dropzone-compact").then((mod) => ({
    default: mod.PrimitiveDropzoneCompactExample,
  }));

export const loadPrimitiveDropzoneExample = () =>
  import("@/src/registry/examples/control-ui/primitives/dropzone").then((mod) => ({ default: mod.PrimitiveDropzoneExample }));

export const loadPrimitiveDropzoneOverlayExample = () =>
  import("@/src/registry/examples/control-ui/primitives/dropzone-overlay").then((mod) => ({
    default: mod.PrimitiveDropzoneOverlayExample,
  }));

export const loadPrimitiveEmojiIconPickerExample = () =>
  import("@/src/registry/examples/control-ui/primitives/emoji-icon-picker").then((mod) => ({
    default: mod.PrimitiveEmojiIconPickerExample,
  }));

export const loadPrimitiveEmojiPickerExample = () =>
  import("@/src/registry/examples/control-ui/primitives/emoji-picker").then((mod) => ({ default: mod.PrimitiveEmojiPickerExample }));

export const loadPrimitiveEmptyExample = () =>
  import("@/src/registry/examples/control-ui/primitives/empty").then((mod) => ({ default: mod.PrimitiveEmptyExample }));

export const loadPrimitiveFieldChoiceCardExample = () =>
  import("@/src/registry/examples/control-ui/primitives/field-choice-card").then((mod) => ({
    default: mod.PrimitiveFieldChoiceCardExample,
  }));

export const loadPrimitiveFieldExample = () =>
  import("@/src/registry/examples/control-ui/primitives/field").then((mod) => ({ default: mod.PrimitiveFieldExample }));

export const loadPrimitiveFloatingDrawerExample = () =>
  import("@/src/registry/examples/control-ui/primitives/drawer-floating").then((mod) => ({ default: mod.PrimitiveFloatingDrawerExample }));

export const loadPrimitiveFloatingToolbarExample = () =>
  import("@/src/registry/examples/control-ui/primitives/toolbar-floating").then((mod) => ({
    default: mod.PrimitiveFloatingToolbarExample,
  }));

export const loadPrimitiveFlowExample = () =>
  import("@/src/registry/examples/control-ui/primitives/flow").then((mod) => ({ default: mod.PrimitiveFlowExample }));

export const loadPrimitiveFormExample = () =>
  import("@/src/registry/examples/control-ui/primitives/form").then((mod) => ({ default: mod.PrimitiveFormExample }));

export const loadPrimitiveGradientEditorExample = () =>
  import("@/src/registry/examples/control-ui/primitives/gradient-editor").then((mod) => ({ default: mod.PrimitiveGradientEditorExample }));

export const loadPrimitiveHoverCardExample = () =>
  import("@/src/registry/examples/control-ui/primitives/hover-card").then((mod) => ({ default: mod.PrimitiveHoverCardExample }));

export const loadPrimitiveIconPickerExample = () =>
  import("@/src/registry/examples/control-ui/primitives/icon-picker").then((mod) => ({ default: mod.PrimitiveIconPickerExample }));

export const loadPrimitiveInfiniteCanvasEmbeddedExample = () =>
  import("@/src/registry/examples/control-ui/primitives/infinite-canvas-embedded").then((mod) => ({
    default: mod.PrimitiveInfiniteCanvasEmbeddedExample,
  }));

export const loadPrimitiveInfiniteCanvasExample = () =>
  import("@/src/registry/examples/control-ui/primitives/infinite-canvas").then((mod) => ({ default: mod.PrimitiveInfiniteCanvasExample }));

export const loadPrimitiveInputExample = () =>
  import("@/src/registry/examples/control-ui/primitives/input").then((mod) => ({ default: mod.PrimitiveInputExample }));

export const loadPrimitiveInputGroupExample = () =>
  import("@/src/registry/examples/control-ui/primitives/input-group").then((mod) => ({ default: mod.PrimitiveInputGroupExample }));

export const loadPrimitiveInputOtpExample = () =>
  import("@/src/registry/examples/control-ui/primitives/input-otp").then((mod) => ({ default: mod.PrimitiveInputOtpExample }));

export const loadPrimitiveItemExample = () =>
  import("@/src/registry/examples/control-ui/primitives/item").then((mod) => ({ default: mod.PrimitiveItemExample }));

export const loadPrimitiveKbdExample = () =>
  import("@/src/registry/examples/control-ui/primitives/kbd").then((mod) => ({ default: mod.PrimitiveKbdExample }));

export const loadPrimitiveLevelMeterExample = () =>
  import("@/src/registry/examples/control-ui/primitives/level-meter").then((mod) => ({ default: mod.PrimitiveLevelMeterExample }));

export const loadPrimitiveLiveStatusExample = () =>
  import("@/src/registry/examples/control-ui/primitives/live-status").then((mod) => ({ default: mod.PrimitiveLiveStatusExample }));

export const loadPrimitiveMarkdownExample = () =>
  import("@/src/registry/examples/control-ui/primitives/markdown").then((mod) => ({ default: mod.PrimitiveMarkdownExample }));

export const loadPrimitiveMenubarExample = () =>
  import("@/src/registry/examples/control-ui/primitives/menubar").then((mod) => ({ default: mod.PrimitiveMenubarExample }));

export const loadPrimitiveMeterExample = () =>
  import("@/src/registry/examples/control-ui/primitives/meter").then((mod) => ({ default: mod.PrimitiveMeterExample }));

export const loadPrimitiveMorphingPanelConfirmationExample = () =>
  import("@/src/registry/examples/control-ui/primitives/morphing-panel").then((mod) => ({
    default: mod.PrimitiveMorphingPanelConfirmationExample,
  }));

export const loadPrimitiveMorphingPanelExample = () =>
  import("@/src/registry/examples/control-ui/primitives/morphing-panel").then((mod) => ({ default: mod.PrimitiveMorphingPanelExample }));

export const loadPrimitiveMorphingPanelMenuExample = () =>
  import("@/src/registry/examples/control-ui/primitives/morphing-panel").then((mod) => ({
    default: mod.PrimitiveMorphingPanelMenuExample,
  }));

export const loadPrimitiveNativeSelectExample = () =>
  import("@/src/registry/examples/control-ui/primitives/native-select").then((mod) => ({ default: mod.PrimitiveNativeSelectExample }));

export const loadPrimitiveNavigationMenuExample = () =>
  import("@/src/registry/examples/control-ui/primitives/navigation-menu").then((mod) => ({ default: mod.PrimitiveNavigationMenuExample }));

export const loadPrimitiveNestedDrawerExample = () =>
  import("@/src/registry/examples/control-ui/primitives/drawer-nested").then((mod) => ({ default: mod.PrimitiveNestedDrawerExample }));

export const loadPrimitiveNumberFieldExample = () =>
  import("@/src/registry/examples/control-ui/primitives/number-field").then((mod) => ({ default: mod.PrimitiveNumberFieldExample }));

export const loadPrimitivePageLayoutExample = () =>
  import("@/src/registry/examples/control-ui/primitives/page-layout").then((mod) => ({ default: mod.PrimitivePageLayoutExample }));

export const loadPrimitivePaginationExample = () =>
  import("@/src/registry/examples/control-ui/primitives/pagination").then((mod) => ({ default: mod.PrimitivePaginationExample }));

export const loadPrimitivePhoneInputExample = () =>
  import("@/src/registry/examples/control-ui/primitives/phone-input").then((mod) => ({ default: mod.PrimitivePhoneInputExample }));

export const loadPrimitivePopoverExample = () =>
  import("@/src/registry/examples/control-ui/primitives/popover").then((mod) => ({ default: mod.PrimitivePopoverExample }));

export const loadPrimitiveProgressExample = () =>
  import("@/src/registry/examples/control-ui/primitives/progress").then((mod) => ({ default: mod.PrimitiveProgressExample }));

export const loadPrimitiveProgressiveBlurExample = () =>
  import("@/src/registry/examples/control-ui/primitives/progressive-blur").then((mod) => ({
    default: mod.PrimitiveProgressiveBlurExample,
  }));

export const loadPrimitiveRadioGroupExample = () =>
  import("@/src/registry/examples/control-ui/primitives/radio-group").then((mod) => ({ default: mod.PrimitiveRadioGroupExample }));

export const loadPrimitiveResizableExample = () =>
  import("@/src/registry/examples/control-ui/primitives/resizable").then((mod) => ({ default: mod.PrimitiveResizableExample }));

export const loadPrimitiveResizableFloatingExample = () =>
  import("@/src/registry/examples/control-ui/primitives/resizable-floating").then((mod) => ({
    default: mod.PrimitiveResizableFloatingExample,
  }));

export const loadPrimitiveResizableHoverHandleExample = () =>
  import("@/src/registry/examples/control-ui/primitives/resizable-hover-handle").then((mod) => ({
    default: mod.PrimitiveResizableHoverHandleExample,
  }));

export const loadPrimitiveResizableLayoutExample = () =>
  import("@/src/registry/examples/control-ui/primitives/resizable").then((mod) => ({ default: mod.PrimitiveResizableLayoutExample }));

export const loadPrimitiveResizeHandleExample = () =>
  import("@/src/registry/examples/control-ui/primitives/resize-handle").then((mod) => ({ default: mod.PrimitiveResizeHandleExample }));

export const loadPrimitiveResponsiveDialogExample = () =>
  import("@/src/registry/examples/control-ui/primitives/responsive-dialog").then((mod) => ({
    default: mod.PrimitiveResponsiveDialogExample,
  }));

export const loadPrimitiveRevealExample = () =>
  import("@/src/registry/examples/control-ui/primitives/reveal").then((mod) => ({ default: mod.PrimitiveRevealExample }));

export const loadPrimitiveRichTooltipExample = () =>
  import("@/src/registry/examples/control-ui/primitives/rich-tooltip").then((mod) => ({ default: mod.PrimitiveRichTooltipExample }));

export const loadPrimitiveRichTooltipInPanelExample = () =>
  import("@/src/registry/examples/control-ui/primitives/rich-tooltip-in-panel").then((mod) => ({
    default: mod.PrimitiveRichTooltipInPanelExample,
  }));

export const loadPrimitiveScrollableDrawerExample = () =>
  import("@/src/registry/examples/control-ui/primitives/drawer-scrollable").then((mod) => ({
    default: mod.PrimitiveScrollableDrawerExample,
  }));

export const loadPrimitiveScrollAreaExample = () =>
  import("@/src/registry/examples/control-ui/primitives/scroll-area").then((mod) => ({ default: mod.PrimitiveScrollAreaExample }));

export const loadPrimitiveSelectExample = () =>
  import("@/src/registry/examples/control-ui/primitives/select").then((mod) => ({ default: mod.PrimitiveSelectExample }));

export const loadPrimitiveSeparatorExample = () =>
  import("@/src/registry/examples/control-ui/primitives/separator").then((mod) => ({ default: mod.PrimitiveSeparatorExample }));

export const loadPrimitiveSheetExample = () =>
  import("@/src/registry/examples/control-ui/primitives/sheet").then((mod) => ({ default: mod.PrimitiveSheetExample }));

export const loadPrimitiveSidebarBottomNavExample = () =>
  import("@/src/registry/examples/control-ui/primitives/sidebar-mobile").then((mod) => ({ default: mod.PrimitiveSidebarBottomNavExample }));

export const loadPrimitiveSidebarDoubleContentExample = () =>
  import("@/src/registry/examples/control-ui/primitives/sidebar-double").then((mod) => ({
    default: mod.PrimitiveSidebarDoubleContentExample,
  }));

export const loadPrimitiveSidebarDoubleExample = () =>
  import("@/src/registry/examples/control-ui/primitives/sidebar-double").then((mod) => ({ default: mod.PrimitiveSidebarDoubleExample }));

export const loadPrimitiveSidebarExample = () =>
  import("@/src/registry/examples/control-ui/primitives/sidebar").then((mod) => ({ default: mod.PrimitiveSidebarExample }));

export const loadPrimitiveSidebarFloatingExample = () =>
  import("@/src/registry/examples/control-ui/primitives/sidebar").then((mod) => ({ default: mod.PrimitiveSidebarFloatingExample }));

export const loadPrimitiveSidebarInsetExample = () =>
  import("@/src/registry/examples/control-ui/primitives/sidebar").then((mod) => ({ default: mod.PrimitiveSidebarInsetExample }));

export const loadPrimitiveSidebarMobileFloatingExample = () =>
  import("@/src/registry/examples/control-ui/primitives/sidebar-mobile").then((mod) => ({
    default: mod.PrimitiveSidebarMobileFloatingExample,
  }));

export const loadPrimitiveSidebarNestedExample = () =>
  import("@/src/registry/examples/control-ui/primitives/sidebar").then((mod) => ({ default: mod.PrimitiveSidebarNestedExample }));

export const loadPrimitiveSidebarResizableExample = () =>
  import("@/src/registry/examples/control-ui/primitives/sidebar").then((mod) => ({ default: mod.PrimitiveSidebarResizableExample }));

export const loadPrimitiveSidebarRightExample = () =>
  import("@/src/registry/examples/control-ui/primitives/sidebar").then((mod) => ({ default: mod.PrimitiveSidebarRightExample }));

export const loadPrimitiveSkeletonExample = () =>
  import("@/src/registry/examples/control-ui/primitives/skeleton").then((mod) => ({ default: mod.PrimitiveSkeletonExample }));

export const loadPrimitiveSliderExample = () =>
  import("@/src/registry/examples/control-ui/primitives/slider").then((mod) => ({ default: mod.PrimitiveSliderExample }));

export const loadPrimitiveSpinnerExample = () =>
  import("@/src/registry/examples/control-ui/primitives/spinner").then((mod) => ({ default: mod.PrimitiveSpinnerExample }));

export const loadPrimitiveStepperExample = () =>
  import("@/src/registry/examples/control-ui/primitives/stepper").then((mod) => ({ default: mod.PrimitiveStepperExample }));

export const loadPrimitiveSwapExample = () =>
  import("@/src/registry/examples/control-ui/primitives/swap").then((mod) => ({ default: mod.PrimitiveSwapExample }));

export const loadPrimitiveSwitchExample = () =>
  import("@/src/registry/examples/control-ui/primitives/switch").then((mod) => ({ default: mod.PrimitiveSwitchExample }));

export const loadPrimitiveTableExample = () =>
  import("@/src/registry/examples/control-ui/primitives/table").then((mod) => ({ default: mod.PrimitiveTableExample }));

export const loadPrimitiveTableOfContentsExample = () =>
  import("@/src/registry/examples/control-ui/primitives/table-of-contents").then((mod) => ({
    default: mod.PrimitiveTableOfContentsExample,
  }));

export const loadPrimitiveTableStickyHeaderExample = () =>
  import("@/src/registry/examples/control-ui/primitives/table-sticky-header").then((mod) => ({
    default: mod.PrimitiveTableStickyHeaderExample,
  }));

export const loadPrimitiveTabsExample = () =>
  import("@/src/registry/examples/control-ui/primitives/tabs").then((mod) => ({ default: mod.PrimitiveTabsExample }));

export const loadPrimitiveTextareaExample = () =>
  import("@/src/registry/examples/control-ui/primitives/textarea").then((mod) => ({ default: mod.PrimitiveTextareaExample }));

export const loadPrimitiveTimelineExample = () =>
  import("@/src/registry/examples/control-ui/primitives/timeline").then((mod) => ({ default: mod.PrimitiveTimelineExample }));

export const loadPrimitiveToastExample = () =>
  import("@/src/registry/examples/control-ui/primitives/toast").then((mod) => ({ default: mod.PrimitiveToastExample }));

export const loadPrimitiveToggleExample = () =>
  import("@/src/registry/examples/control-ui/primitives/toggle").then((mod) => ({ default: mod.PrimitiveToggleExample }));

export const loadPrimitiveToggleSlideExample = () =>
  import("@/src/registry/examples/control-ui/primitives/toggle-slide").then((mod) => ({ default: mod.PrimitiveToggleSlideExample }));

export const loadPrimitiveToolbarExample = () =>
  import("@/src/registry/examples/control-ui/primitives/toolbar").then((mod) => ({ default: mod.PrimitiveToolbarExample }));

export const loadPrimitiveTooltipExample = () =>
  import("@/src/registry/examples/control-ui/primitives/tooltip").then((mod) => ({ default: mod.PrimitiveTooltipExample }));

export const loadPrimitiveTrackHighlightExample = () =>
  import("@/src/registry/examples/control-ui/primitives/track-highlight").then((mod) => ({ default: mod.PrimitiveTrackHighlightExample }));

export const loadPrimitiveTrackHighlightSelectionExample = () =>
  import("@/src/registry/examples/control-ui/primitives/track-highlight").then((mod) => ({
    default: mod.PrimitiveTrackHighlightSelectionExample,
  }));

export const loadPrimitiveTreeExample = () =>
  import("@/src/registry/examples/control-ui/primitives/tree").then((mod) => ({ default: mod.PrimitiveTreeExample }));

export const loadPrimitiveTreeMultipleExample = () =>
  import("@/src/registry/examples/control-ui/primitives/tree-multiple").then((mod) => ({ default: mod.PrimitiveTreeMultipleExample }));

export const loadPrimitiveTreeOpenAndExpandExample = () =>
  import("@/src/registry/examples/control-ui/primitives/tree-open-and-expand").then((mod) => ({
    default: mod.PrimitiveTreeOpenAndExpandExample,
  }));

export const loadPrimitiveTriggerMenuExample = () =>
  import("@/src/registry/examples/control-ui/primitives/trigger-menu").then((mod) => ({ default: mod.PrimitiveTriggerMenuExample }));

export const loadProgressiveBlurHorizontalExample = () =>
  import("@/src/registry/examples/control-ui/primitives/progressive-blur").then((mod) => ({
    default: mod.ProgressiveBlurHorizontalExample,
  }));

export const loadProgressiveBlurScrollExample = () =>
  import("@/src/registry/examples/control-ui/primitives/progressive-blur").then((mod) => ({ default: mod.ProgressiveBlurScrollExample }));

export const loadScrollAreaGutterExample = () =>
  import("@/src/registry/examples/control-ui/primitives/scroll-area").then((mod) => ({ default: mod.ScrollAreaGutterExample }));

export const loadSerializeExample = () =>
  import("@/src/registry/examples/control-ui/serialize").then((mod) => ({ default: mod.SerializeExample }));

export const loadSettingsExample = () =>
  import("@/src/registry/examples/control-ui/settings").then((mod) => ({ default: mod.SettingsExample }));

export const loadSourceBadgeExample = () =>
  import("@/src/registry/examples/control-ui/source-badge").then((mod) => ({ default: mod.SourceBadgeExample }));

export const loadTaskListExample = () =>
  import("@/src/registry/examples/control-ui/task-list").then((mod) => ({ default: mod.TaskListExample }));

export const loadTeamChatExample = () =>
  import("@/src/registry/examples/control-ui/team-chat/team-chat").then((mod) => ({ default: mod.TeamChatExample }));

export const loadThemeToggleExample = () =>
  import("@/src/registry/examples/control-ui/theme-toggle").then((mod) => ({ default: mod.ThemeToggleExample }));

export const loadThreadRailExample = () =>
  import("@/src/registry/examples/control-ui/thread-rail").then((mod) => ({ default: mod.ThreadRailExample }));

export const loadToolApprovalExample = () =>
  import("@/src/registry/examples/control-ui/tool-approval").then((mod) => ({ default: mod.ToolApprovalExample }));

export const loadTranscriptDividerExample = () =>
  import("@/src/registry/examples/control-ui/transcript-divider").then((mod) => ({ default: mod.TranscriptDividerExample }));

export const loadTypographyTokensExample = () =>
  import("@/src/registry/examples/control-ui/primitives/typography").then((mod) => ({ default: mod.TypographyTokensExample }));

export const loadUserAskExample = () =>
  import("@/src/registry/examples/control-ui/user-ask").then((mod) => ({ default: mod.UserAskExample }));
