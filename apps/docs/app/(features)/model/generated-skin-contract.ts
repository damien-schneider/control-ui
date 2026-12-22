import "server-only";

import type { SkinContract } from "@/scripts/skin-contract/model";

export const generatedSkinContract: SkinContract = {
  version: 1,
  selectorPattern: '[data-skin="{skin}"] [data-control-family="{family}"]:where([data-slot="{part}"])',
  registryItemMapping: {
    accordion: ["accordion"],
    "action-bar": ["action-bar"],
    activity: ["activity"],
    alert: ["alert"],
    "alert-dialog": ["alert-dialog"],
    "app-shell": ["app-shell"],
    "aspect-ratio": ["aspect-ratio"],
    "audio-device-select": ["audio-device-select"],
    "audio-recorder": ["audio-recorder"],
    "audio-visualizer": ["audio-visualizer", "audio-visualizer-bar", "audio-visualizer-line"],
    "audio-visualizer-line": ["audio-visualizer-line"],
    autocomplete: ["autocomplete"],
    avatar: ["avatar"],
    badge: ["badge"],
    breadcrumb: ["breadcrumb"],
    button: ["button"],
    "button-group": ["button-group"],
    calendar: ["calendar"],
    card: ["card"],
    "channel-strip": ["channel-strip"],
    chart: ["chart"],
    "chat-composer": ["chat-composer"],
    "chat-composer-attachment": ["chat-composer-attachment"],
    "chat-composer-attachments": ["chat-composer-attachment"],
    "chat-composer-editor": ["chat-composer"],
    "chat-layout": ["chat-layout"],
    "chat-message": ["chat-message"],
    "chat-thread": ["chat-layout"],
    "chat-turn": ["chat-layout"],
    "chat-workspace": ["chat-workspace"],
    checkbox: ["checkbox"],
    "checkbox-group": ["checkbox-group"],
    code: ["code"],
    "code-diff": ["code-diff"],
    collapsible: ["collapsible"],
    "color-picker": ["color-picker"],
    combobox: ["combobox"],
    command: ["command"],
    context: ["context"],
    "context-menu": ["context-menu"],
    dialog: ["dialog"],
    "dockable-panel": ["dockable-panel"],
    drawer: ["drawer"],
    "dropdown-menu": ["dropdown-menu"],
    dropzone: ["dropzone"],
    "dynamic-notification": ["dynamic-notification"],
    "emoji-icon-picker": ["emoji-picker"],
    "emoji-picker": ["emoji-picker"],
    empty: ["empty"],
    field: ["field"],
    "filter-bar": ["filter-bar"],
    flow: ["flow"],
    form: ["form"],
    "gradient-editor": ["color-picker"],
    "hover-card": ["hover-card"],
    "icon-picker": ["icon-picker"],
    "infinite-canvas": ["infinite-canvas"],
    "inline-attachment": ["inline-attachment"],
    "inline-citation": ["inline-citation"],
    input: ["input"],
    "input-group": ["autocomplete", "combobox", "input", "input-group"],
    "input-otp": ["input-otp"],
    item: ["item"],
    kbd: ["kbd"],
    label: ["label"],
    "level-meter": ["level-meter"],
    "live-status": ["live-status"],
    markdown: ["markdown"],
    "markdown-block": ["markdown-block"],
    "markdown-editor": ["markdown-editor", "markdown-editor-live", "markdown-editor-parts"],
    menubar: ["menubar"],
    meter: ["meter"],
    "model-switcher": ["model-switcher"],
    "morphing-panel": ["morphing-panel"],
    "native-select": ["native-select"],
    "navigation-menu": ["navigation-menu"],
    "number-field": ["number-field"],
    "page-layout": ["page-layout"],
    pagination: ["pagination"],
    "phone-input": ["phone-input"],
    popover: ["popover"],
    progress: ["progress"],
    "progressive-blur": ["progressive-blur"],
    "provider-logo": ["provider-logo"],
    "radio-group": ["radio-group"],
    resizable: ["resizable"],
    "resize-handle": ["resize-handle"],
    reveal: ["reveal"],
    "rich-tooltip": ["rich-tooltip"],
    "scroll-area": ["scroll-area"],
    select: ["select"],
    separator: ["separator"],
    sheet: ["sheet"],
    sidebar: ["sidebar"],
    "sidebar-layout": ["sidebar-layout-block"],
    skeleton: ["skeleton"],
    slider: ["slider"],
    "source-badge": ["source-badge"],
    spinner: ["spinner"],
    stepper: ["stepper"],
    swap: ["swap"],
    switch: ["switch"],
    table: ["table"],
    "table-of-contents": ["table-of-contents"],
    tabs: ["tabs"],
    "task-list": ["task-list"],
    textarea: ["textarea"],
    "theme-toggle": ["theme-toggle-block"],
    "thinking-level": ["thinking-level"],
    "thread-rail": ["thread-rail"],
    timeline: ["timeline"],
    toast: ["toast"],
    toggle: ["toggle"],
    "tool-approval": ["tool-approval"],
    toolbar: ["toolbar"],
    tooltip: ["tooltip"],
    "track-highlight": ["track-highlight"],
    "transcript-divider": ["transcript-divider"],
    tree: ["tree"],
    "trigger-menu": ["trigger-menu"],
    typography: ["typography"],
    "user-ask": ["user-ask"],
  },
  scopes: {
    accordion: {
      parts: {
        root: {
          family: "accordion",
          registryItems: ["accordion"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        icon: {
          family: "accordion",
          registryItems: ["accordion"],
          states: [],
        },
        item: {
          family: "accordion",
          registryItems: ["accordion"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-index",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        panel: {
          family: "accordion",
          registryItems: ["accordion"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-index",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "panel-content": {
          family: "accordion",
          registryItems: ["accordion"],
          states: [],
        },
        trigger: {
          family: "accordion",
          registryItems: ["accordion"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-index",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-panel-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["accordion"],
    },
    "action-bar": {
      parts: {
        root: {
          family: "action-bar",
          registryItems: ["action-bar"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
          ],
        },
        meta: {
          family: "action-bar",
          registryItems: ["action-bar"],
          states: [],
        },
      },
      registryItems: ["action-bar"],
    },
    activity: {
      parts: {
        root: {
          family: "activity",
          registryItems: ["activity"],
          states: [
            {
              attribute: "data-activity-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["default", "reasoning", "signal", "tool"],
            },
            {
              attribute: "data-activity-name",
              source: "control-ui",
              valueKind: "open",
              values: [],
            },
            {
              attribute: "data-activity-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["error", "pending", "running", "success", "waiting"],
            },
          ],
        },
        chevron: {
          family: "activity",
          registryItems: ["activity"],
          states: [
            {
              attribute: "data-icon-dir",
              source: "control-ui",
              valueKind: "enum",
              values: ["inline"],
            },
          ],
        },
        content: {
          registryItems: ["activity"],
          states: [],
        },
        "content-grid": {
          family: "activity",
          registryItems: ["activity"],
          states: [],
        },
        detail: {
          family: "activity",
          registryItems: ["activity"],
          states: [],
        },
        "detail-content": {
          family: "activity",
          registryItems: ["activity"],
          states: [
            {
              attribute: "data-format",
              source: "control-ui",
              valueKind: "enum",
              values: ["code", "text"],
            },
            {
              attribute: "data-tone",
              source: "control-ui",
              valueKind: "enum",
              values: ["danger", "neutral"],
            },
          ],
        },
        "detail-label": {
          family: "activity",
          registryItems: ["activity"],
          states: [],
        },
        icon: {
          family: "activity",
          registryItems: ["activity"],
          states: [
            {
              attribute: "data-status-icon",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        row: {
          family: "activity",
          registryItems: ["activity"],
          states: [],
        },
        status: {
          family: "activity",
          registryItems: ["activity"],
          states: [
            {
              attribute: "data-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["default", "reasoning", "signal", "tool"],
            },
            {
              attribute: "data-status",
              source: "control-ui",
              valueKind: "enum",
              values: ["error", "pending", "running", "success", "waiting"],
            },
          ],
        },
        title: {
          family: "activity",
          registryItems: ["activity"],
          states: [],
        },
        trigger: {
          family: "activity",
          registryItems: ["activity"],
          states: [],
        },
      },
      registryItems: ["activity"],
    },
    alert: {
      parts: {
        root: {
          family: "alert",
          registryItems: ["alert"],
          states: [
            {
              attribute: "data-tone",
              source: "control-ui",
              valueKind: "enum",
              values: ["danger", "info", "neutral", "success", "warning"],
            },
          ],
        },
        action: {
          family: "alert",
          registryItems: ["alert"],
          states: [],
        },
        description: {
          family: "alert",
          registryItems: ["alert"],
          states: [],
        },
        title: {
          family: "alert",
          registryItems: ["alert"],
          states: [],
        },
      },
      registryItems: ["alert"],
    },
    "alert-dialog": {
      parts: {
        backdrop: {
          family: "popup",
          registryItems: ["alert-dialog"],
          states: [
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["alert-dialog"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        body: {
          family: "popup",
          registryItems: ["alert-dialog"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["alert-dialog"],
            },
          ],
        },
        content: {
          family: "popup",
          registryItems: ["alert-dialog"],
          states: [
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-nested",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-nested-dialog-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["alert-dialog"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        description: {
          family: "popup",
          registryItems: ["alert-dialog"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["alert-dialog"],
            },
          ],
        },
        footer: {
          family: "popup",
          registryItems: ["alert-dialog"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["alert-dialog"],
            },
          ],
        },
        header: {
          family: "popup",
          registryItems: ["alert-dialog"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["alert-dialog"],
            },
          ],
        },
        title: {
          family: "popup",
          registryItems: ["alert-dialog"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["alert-dialog"],
            },
          ],
        },
        trigger: {
          registryItems: ["alert-dialog"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["alert-dialog"],
            },
            {
              attribute: "data-popup-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["alert-dialog"],
    },
    "app-shell": {
      parts: {
        root: {
          family: "app-shell-header",
          registryItems: ["app-shell"],
          states: [],
        },
        corner: {
          family: "app-shell-corner",
          registryItems: ["app-shell"],
          states: [
            {
              attribute: "data-placement",
              source: "control-ui",
              valueKind: "enum",
              values: ["bottom-end", "bottom-start", "top-end", "top-start"],
            },
          ],
        },
      },
      registryItems: ["app-shell"],
    },
    "aspect-ratio": {
      parts: {
        root: {
          registryItems: ["aspect-ratio"],
          states: [],
        },
      },
      registryItems: ["aspect-ratio"],
    },
    "audio-device-select": {
      parts: {
        root: {
          family: "audio-device-select",
          registryItems: ["audio-device-select"],
          states: [],
        },
        content: {
          registryItems: ["audio-device-select"],
          states: [],
        },
        item: {
          registryItems: ["audio-device-select"],
          states: [],
        },
        permission: {
          registryItems: ["audio-device-select"],
          states: [],
        },
        preview: {
          registryItems: ["audio-device-select"],
          states: [],
        },
        status: {
          family: "audio-device-select",
          registryItems: ["audio-device-select"],
          states: [],
        },
        trigger: {
          registryItems: ["audio-device-select"],
          states: [
            {
              attribute: "data-loading",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-missing",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-permission",
              source: "control-ui",
              valueKind: "enum",
              values: ["denied", "granted", "prompt"],
            },
          ],
        },
        value: {
          registryItems: ["audio-device-select"],
          states: [],
        },
      },
      registryItems: ["audio-device-select"],
    },
    "audio-recorder": {
      parts: {
        root: {
          family: "audio-recorder",
          registryItems: ["audio-recorder"],
          states: [
            {
              attribute: "data-disabled",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-error",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["error", "idle", "recorded", "recording", "requesting", "submitting"],
            },
          ],
        },
        actions: {
          family: "audio-recorder",
          registryItems: ["audio-recorder"],
          states: [],
        },
        cancel: {
          registryItems: ["audio-recorder"],
          states: [
            {
              attribute: "data-visible",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        content: {
          family: "audio-recorder",
          registryItems: ["audio-recorder"],
          states: [],
        },
        duration: {
          family: "audio-recorder",
          registryItems: ["audio-recorder"],
          states: [
            {
              attribute: "data-visible",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        status: {
          family: "audio-recorder",
          registryItems: ["audio-recorder"],
          states: [
            {
              attribute: "data-tone",
              source: "control-ui",
              valueKind: "enum",
              values: ["error", "neutral"],
            },
            {
              attribute: "data-visible",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        submit: {
          registryItems: ["audio-recorder"],
          states: [
            {
              attribute: "data-visible",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        trigger: {
          registryItems: ["audio-recorder"],
          states: [
            {
              attribute: "data-recorder-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["error", "idle", "recorded", "recording", "requesting", "submitting"],
            },
            {
              attribute: "data-status-only",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        visualizer: {
          registryItems: ["audio-recorder"],
          states: [
            {
              attribute: "data-visible",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["audio-recorder"],
    },
    "audio-visualizer": {
      parts: {
        root: {
          family: "audio-visualizer",
          registryItems: ["audio-visualizer", "audio-visualizer-bar", "audio-visualizer-line"],
          states: [
            {
              attribute: "data-active",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-align",
              source: "control-ui",
              valueKind: "open",
              values: [],
            },
            {
              attribute: "data-idle",
              source: "control-ui",
              valueKind: "open",
              values: [],
            },
            {
              attribute: "data-loading",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-mirrored",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["bar", "bars", "line"],
            },
          ],
        },
        bar: {
          family: "audio-visualizer",
          registryItems: ["audio-visualizer", "audio-visualizer-bar"],
          states: [
            {
              attribute: "data-index",
              source: "control-ui",
              valueKind: "open",
              values: [],
            },
          ],
        },
        "bar-track": {
          family: "audio-visualizer",
          registryItems: ["audio-visualizer"],
          states: [],
        },
        baseline: {
          family: "audio-visualizer",
          registryItems: ["audio-visualizer-line"],
          states: [],
        },
        track: {
          family: "audio-visualizer",
          registryItems: ["audio-visualizer", "audio-visualizer-bar", "audio-visualizer-line"],
          states: [
            {
              attribute: "data-active",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["audio-visualizer", "audio-visualizer-bar", "audio-visualizer-line"],
    },
    "audio-visualizer-line": {
      parts: {
        waveform: {
          family: "audio-visualizer",
          registryItems: ["audio-visualizer-line"],
          states: [],
        },
      },
      registryItems: ["audio-visualizer-line"],
    },
    autocomplete: {
      parts: {
        root: {
          family: "field",
          registryItems: ["autocomplete"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["autocomplete"],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-list-empty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
            {
              attribute: "data-pressed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        clear: {
          family: "field",
          registryItems: ["autocomplete"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["autocomplete"],
            },
            {
              attribute: "data-popup-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-visible",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        content: {
          family: "popup",
          registryItems: ["autocomplete"],
          states: [
            {
              attribute: "data-align",
              source: "external",
              valueKind: "enum",
              values: ["center", "end", "start"],
            },
            {
              attribute: "data-anchor-hidden",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-empty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["autocomplete"],
            },
            {
              attribute: "data-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        empty: {
          family: "popup",
          registryItems: ["autocomplete"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["autocomplete"],
            },
          ],
        },
        group: {
          family: "field",
          registryItems: ["autocomplete"],
          states: [
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["autocomplete"],
            },
          ],
        },
        "group-label": {
          family: "popup",
          registryItems: ["autocomplete"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["autocomplete"],
            },
          ],
        },
        input: {
          family: "field",
          registryItems: ["autocomplete"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["autocomplete"],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-list-empty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
            {
              attribute: "data-pressed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-required",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["lg", "md", "sm", "xs"],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        item: {
          family: "popup",
          registryItems: ["autocomplete"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-highlighted",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["autocomplete"],
            },
          ],
        },
        "item-text": {
          family: "popup",
          registryItems: ["autocomplete"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["autocomplete"],
            },
          ],
        },
        list: {
          family: "popup",
          registryItems: ["autocomplete"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["autocomplete"],
            },
          ],
        },
        positioner: {
          family: "popup",
          registryItems: ["autocomplete"],
          states: [
            {
              attribute: "data-align",
              source: "external",
              valueKind: "enum",
              values: ["center", "end", "start"],
            },
            {
              attribute: "data-anchor-hidden",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-empty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["autocomplete"],
            },
            {
              attribute: "data-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
          ],
        },
      },
      registryItems: ["autocomplete"],
    },
    avatar: {
      parts: {
        root: {
          family: "avatar",
          registryItems: ["avatar"],
          states: [
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["lg", "md", "sm", "xs"],
            },
          ],
        },
        badge: {
          family: "avatar",
          registryItems: ["avatar"],
          states: [
            {
              attribute: "data-status",
              source: "control-ui",
              valueKind: "enum",
              values: ["away", "busy", "offline", "online"],
            },
          ],
        },
        fallback: {
          family: "avatar",
          registryItems: ["avatar"],
          states: [],
        },
        group: {
          family: "avatar",
          registryItems: ["avatar"],
          states: [],
        },
        image: {
          family: "avatar",
          registryItems: ["avatar"],
          states: [
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-error",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-loading",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["avatar"],
    },
    badge: {
      parts: {
        root: {
          family: "badge",
          registryItems: ["badge"],
          states: [
            {
              attribute: "data-color",
              source: "control-ui",
              valueKind: "enum",
              values: ["blue", "green", "neutral", "orange", "pink", "primary", "purple", "red", "yellow"],
            },
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["md", "sm"],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["default", "ghost", "outline"],
            },
          ],
        },
      },
      registryItems: ["badge"],
    },
    breadcrumb: {
      parts: {
        root: {
          family: "breadcrumb",
          registryItems: ["breadcrumb"],
          states: [],
        },
        ellipsis: {
          family: "breadcrumb",
          registryItems: ["breadcrumb"],
          states: [],
        },
        item: {
          family: "breadcrumb",
          registryItems: ["breadcrumb"],
          states: [],
        },
        link: {
          family: "breadcrumb",
          registryItems: ["breadcrumb"],
          states: [],
        },
        list: {
          family: "breadcrumb",
          registryItems: ["breadcrumb"],
          states: [],
        },
        page: {
          family: "breadcrumb",
          registryItems: ["breadcrumb"],
          states: [],
        },
        separator: {
          family: "breadcrumb",
          registryItems: ["breadcrumb"],
          states: [],
        },
      },
      registryItems: ["breadcrumb"],
    },
    button: {
      parts: {
        root: {
          family: "button",
          registryItems: ["button"],
          states: [
            {
              attribute: "data-active",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-icon-only",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-layout",
              source: "control-ui",
              valueKind: "enum",
              values: ["inline", "tile"],
            },
            {
              attribute: "data-shape",
              source: "control-ui",
              valueKind: "enum",
              values: ["circle", "default"],
            },
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["lg", "md", "sm", "xs"],
            },
            {
              attribute: "data-tone",
              source: "control-ui",
              valueKind: "enum",
              values: ["danger", "neutral", "primary"],
            },
            {
              attribute: "data-track-item",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["dashed", "ghost", "link", "quiet", "scrim", "solid", "surface"],
            },
          ],
        },
        content: {
          family: "button",
          registryItems: ["button"],
          states: [],
        },
      },
      registryItems: ["button"],
    },
    "button-group": {
      parts: {
        root: {
          family: "button-group",
          registryItems: ["button-group"],
          states: [
            {
              attribute: "data-join",
              source: "control-ui",
              valueKind: "enum",
              values: ["frame", "overlap"],
            },
            {
              attribute: "data-orientation",
              source: "control-ui",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-track",
              source: "control-ui",
              valueKind: "enum",
              values: ["hover", "none"],
            },
          ],
        },
        text: {
          family: "button-group",
          registryItems: ["button-group"],
          states: [
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["lg", "md", "sm", "xs"],
            },
          ],
        },
      },
      registryItems: ["button-group"],
    },
    calendar: {
      parts: {
        root: {
          family: "calendar",
          registryItems: ["calendar"],
          states: [],
        },
        "caption-label": {
          family: "calendar",
          registryItems: ["calendar"],
          states: [],
        },
        chevron: {
          family: "calendar",
          registryItems: ["calendar"],
          states: [
            {
              attribute: "data-icon-dir",
              source: "control-ui",
              valueKind: "enum",
              values: ["inline"],
            },
          ],
        },
        day: {
          family: "calendar",
          registryItems: ["calendar"],
          states: [
            {
              attribute: "data-range-end",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-range-middle",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-range-start",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-selected-single",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-today",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "day-cell": {
          family: "calendar",
          registryItems: ["calendar"],
          states: [
            {
              attribute: "data-weekend",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        dropdown: {
          family: "calendar",
          registryItems: ["calendar"],
          states: [
            {
              attribute: "data-disabled",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focus-ring",
              source: "control-ui",
              valueKind: "enum",
              values: ["within"],
            },
          ],
        },
        "dropdown-label": {
          family: "calendar",
          registryItems: ["calendar"],
          states: [],
        },
        "dropdown-select": {
          family: "calendar",
          registryItems: ["calendar"],
          states: [],
        },
        dropdowns: {
          family: "calendar",
          registryItems: ["calendar"],
          states: [],
        },
        month: {
          family: "calendar",
          registryItems: ["calendar"],
          states: [],
        },
        "month-caption": {
          family: "calendar",
          registryItems: ["calendar"],
          states: [],
        },
        "month-grid": {
          family: "calendar",
          registryItems: ["calendar"],
          states: [],
        },
        months: {
          family: "calendar",
          registryItems: ["calendar"],
          states: [],
        },
        nav: {
          family: "calendar",
          registryItems: ["calendar"],
          states: [],
        },
        "nav-button": {
          family: "calendar",
          registryItems: ["calendar"],
          states: [],
        },
        "week-number": {
          family: "calendar",
          registryItems: ["calendar"],
          states: [],
        },
        "week-number-header": {
          family: "calendar",
          registryItems: ["calendar"],
          states: [],
        },
        weekday: {
          family: "calendar",
          registryItems: ["calendar"],
          states: [],
        },
      },
      registryItems: ["calendar"],
    },
    card: {
      parts: {
        root: {
          family: "card",
          registryItems: ["card"],
          states: [
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["default", "sm"],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["default", "sectioned"],
            },
          ],
        },
        action: {
          family: "card",
          registryItems: ["card"],
          states: [],
        },
        content: {
          family: "card",
          registryItems: ["card"],
          states: [],
        },
        description: {
          family: "card",
          registryItems: ["card"],
          states: [],
        },
        footer: {
          family: "card",
          registryItems: ["card"],
          states: [],
        },
        header: {
          family: "card",
          registryItems: ["card"],
          states: [],
        },
        link: {
          family: "card",
          registryItems: ["card"],
          states: [
            {
              attribute: "data-focus-ring",
              source: "control-ui",
              valueKind: "enum",
              values: ["none"],
            },
          ],
        },
        title: {
          family: "card",
          registryItems: ["card"],
          states: [],
        },
      },
      registryItems: ["card"],
    },
    "channel-strip": {
      parts: {
        root: {
          family: "channel-strip",
          registryItems: ["channel-strip"],
          states: [
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["default", "master"],
            },
          ],
        },
        actions: {
          family: "channel-strip",
          registryItems: ["channel-strip"],
          states: [],
        },
        body: {
          family: "channel-strip",
          registryItems: ["channel-strip"],
          states: [],
        },
        controls: {
          family: "channel-strip",
          registryItems: ["channel-strip"],
          states: [],
        },
        header: {
          family: "channel-strip",
          registryItems: ["channel-strip"],
          states: [],
        },
        mixer: {
          family: "channel-strip",
          registryItems: ["channel-strip"],
          states: [],
        },
        title: {
          family: "channel-strip",
          registryItems: ["channel-strip"],
          states: [],
        },
        value: {
          family: "channel-strip",
          registryItems: ["channel-strip"],
          states: [],
        },
      },
      registryItems: ["channel-strip"],
    },
    chart: {
      parts: {
        root: {
          family: "chart",
          registryItems: ["chart"],
          states: [],
        },
        center: {
          family: "chart",
          registryItems: ["chart"],
          states: [],
        },
        "hatch-stripe": {
          family: "chart",
          registryItems: ["chart"],
          states: [],
        },
        "hatch-tint": {
          family: "chart",
          registryItems: ["chart"],
          states: [],
        },
        legend: {
          family: "chart",
          registryItems: ["chart"],
          states: [],
        },
        "legend-item": {
          family: "chart",
          registryItems: ["chart"],
          states: [
            {
              attribute: "data-fill",
              source: "control-ui",
              valueKind: "enum",
              values: ["gradient", "hatched", "solid"],
            },
            {
              attribute: "data-hidden",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "legend-toggle": {
          family: "chart",
          registryItems: ["chart"],
          states: [],
        },
        patterns: {
          family: "chart",
          registryItems: ["chart"],
          states: [],
        },
        plot: {
          family: "chart",
          registryItems: ["chart"],
          states: [
            {
              attribute: "data-focus-ring",
              source: "control-ui",
              valueKind: "enum",
              values: ["within"],
            },
          ],
        },
        swatch: {
          family: "chart",
          registryItems: ["chart"],
          states: [
            {
              attribute: "data-hidden",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        tooltip: {
          family: "chart",
          registryItems: ["chart"],
          states: [],
        },
        "tooltip-label": {
          family: "chart",
          registryItems: ["chart"],
          states: [],
        },
        "tooltip-row": {
          family: "chart",
          registryItems: ["chart"],
          states: [
            {
              attribute: "data-active",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "tooltip-title": {
          family: "chart",
          registryItems: ["chart"],
          states: [],
        },
        "tooltip-value": {
          family: "chart",
          registryItems: ["chart"],
          states: [],
        },
      },
      registryItems: ["chart"],
    },
    "chat-composer": {
      parts: {
        root: {
          family: "chat-composer",
          registryItems: ["chat-composer"],
          states: [
            {
              attribute: "data-density",
              source: "control-ui",
              valueKind: "enum",
              values: ["comfortable", "compact"],
            },
            {
              attribute: "data-draft",
              source: "control-ui",
              valueKind: "open",
              values: [],
            },
            {
              attribute: "data-layout",
              source: "control-ui",
              valueKind: "enum",
              values: ["auto", "stacked"],
            },
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["disabled", "idle", "submitting"],
            },
          ],
        },
        accent: {
          family: "chat-composer",
          registryItems: ["chat-composer"],
          states: [],
        },
        footer: {
          family: "chat-composer",
          registryItems: ["chat-composer"],
          states: [],
        },
        header: {
          family: "chat-composer",
          registryItems: ["chat-composer"],
          states: [],
        },
        mention: {
          family: "chat-composer",
          registryItems: ["chat-composer"],
          states: [
            {
              attribute: "data-icon",
              source: "control-ui",
              valueKind: "open",
              values: [],
            },
            {
              attribute: "data-id",
              source: "control-ui",
              valueKind: "open",
              values: [],
            },
            {
              attribute: "data-mention",
              source: "control-ui",
              valueKind: "open",
              values: [],
            },
          ],
        },
        "mention-description": {
          family: "chat-composer",
          registryItems: ["chat-composer"],
          states: [],
        },
        "mention-icon": {
          family: "chat-composer",
          registryItems: ["chat-composer"],
          states: [],
        },
        "mention-label": {
          family: "chat-composer",
          registryItems: ["chat-composer"],
          states: [],
        },
        shell: {
          family: "chat-composer",
          registryItems: ["chat-composer"],
          states: [
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["disabled", "idle", "submitting"],
            },
          ],
        },
        submit: {
          registryItems: ["chat-composer"],
          states: [
            {
              attribute: "data-stop",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        textarea: {
          family: "chat-composer",
          registryItems: ["chat-composer"],
          states: [],
        },
        toolbar: {
          family: "chat-composer",
          registryItems: ["chat-composer"],
          states: [],
        },
        tools: {
          family: "chat-composer",
          registryItems: ["chat-composer"],
          states: [],
        },
      },
      registryItems: ["chat-composer"],
    },
    "chat-composer-attachment": {
      parts: {
        root: {
          family: "chat-composer-attachment",
          registryItems: ["chat-composer-attachment"],
          states: [
            {
              attribute: "data-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["archive", "audio", "document", "file", "image", "pdf", "spreadsheet", "video"],
            },
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["error", "idle", "uploaded", "uploading"],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["file", "preview"],
            },
          ],
        },
        content: {
          family: "chat-composer-attachment",
          registryItems: ["chat-composer-attachment"],
          states: [],
        },
        description: {
          family: "chat-composer-attachment",
          registryItems: ["chat-composer-attachment"],
          states: [
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["error", "idle", "uploaded", "uploading"],
            },
          ],
        },
        preview: {
          family: "chat-composer-attachment",
          registryItems: ["chat-composer-attachment"],
          states: [],
        },
        "preview-label": {
          family: "chat-composer-attachment",
          registryItems: ["chat-composer-attachment"],
          states: [],
        },
        progress: {
          family: "chat-composer-attachment",
          registryItems: ["chat-composer-attachment"],
          states: [],
        },
        "progress-indicator": {
          family: "chat-composer-attachment",
          registryItems: ["chat-composer-attachment"],
          states: [],
        },
        remove: {
          registryItems: ["chat-composer-attachment"],
          states: [
            {
              attribute: "data-chat-composer-attachment-remove",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        title: {
          family: "chat-composer-attachment",
          registryItems: ["chat-composer-attachment"],
          states: [],
        },
      },
      registryItems: ["chat-composer-attachment"],
    },
    "chat-composer-attachments": {
      parts: {
        root: {
          family: "chat-composer-attachment",
          registryItems: ["chat-composer-attachment"],
          states: [],
        },
        list: {
          family: "chat-composer-attachment",
          registryItems: ["chat-composer-attachment"],
          states: [],
        },
        scroll: {
          registryItems: ["chat-composer-attachment"],
          states: [],
        },
      },
      registryItems: ["chat-composer-attachment"],
    },
    "chat-composer-editor": {
      parts: {
        editor: {
          family: "chat-composer",
          registryItems: ["chat-composer"],
          states: [],
        },
        "editor-root": {
          family: "chat-composer",
          registryItems: ["chat-composer"],
          states: [],
        },
        fallback: {
          family: "chat-composer",
          registryItems: ["chat-composer"],
          states: [],
        },
        placeholder: {
          family: "chat-composer",
          registryItems: ["chat-composer"],
          states: [],
        },
      },
      registryItems: ["chat-composer"],
    },
    "chat-layout": {
      parts: {
        root: {
          family: "chat-layout",
          registryItems: ["chat-layout"],
          states: [
            {
              attribute: "data-chrome",
              source: "control-ui",
              valueKind: "enum",
              values: ["embedded", "panel"],
            },
          ],
        },
        actions: {
          family: "chat-layout",
          registryItems: ["chat-layout"],
          states: [],
        },
        description: {
          family: "chat-layout",
          registryItems: ["chat-layout"],
          states: [],
        },
        header: {
          family: "chat-layout",
          registryItems: ["chat-layout"],
          states: [],
        },
        title: {
          family: "chat-layout",
          registryItems: ["chat-layout"],
          states: [],
        },
      },
      registryItems: ["chat-layout"],
    },
    "chat-message": {
      parts: {
        root: {
          family: "chat-message",
          registryItems: ["chat-message"],
          states: [
            {
              attribute: "data-continuation",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-density",
              source: "control-ui",
              valueKind: "enum",
              values: ["comfortable", "compact"],
            },
            {
              attribute: "data-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["typing"],
            },
            {
              attribute: "data-layout",
              source: "control-ui",
              valueKind: "enum",
              values: ["bubble", "flat"],
            },
            {
              attribute: "data-role",
              source: "control-ui",
              valueKind: "enum",
              values: ["assistant", "participant", "system", "tool", "user"],
            },
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["error", "idle", "pending", "streaming"],
            },
          ],
        },
        actions: {
          family: "chat-message",
          registryItems: ["chat-message"],
          states: [
            {
              attribute: "data-layout",
              source: "control-ui",
              valueKind: "enum",
              values: ["bubble", "flat"],
            },
          ],
        },
        "actions-surface": {
          family: "popup",
          registryItems: ["chat-message"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["toolbar"],
            },
            {
              attribute: "data-popup-static",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        author: {
          family: "chat-message",
          registryItems: ["chat-message"],
          states: [
            {
              attribute: "data-layout",
              source: "control-ui",
              valueKind: "enum",
              values: ["bubble", "flat"],
            },
          ],
        },
        avatar: {
          family: "chat-message",
          registryItems: ["chat-message"],
          states: [
            {
              attribute: "data-continuation",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-layout",
              source: "control-ui",
              valueKind: "enum",
              values: ["bubble", "flat"],
            },
          ],
        },
        body: {
          family: "chat-message",
          registryItems: ["chat-message"],
          states: [
            {
              attribute: "data-layout",
              source: "control-ui",
              valueKind: "enum",
              values: ["bubble", "flat"],
            },
            {
              attribute: "data-role",
              source: "control-ui",
              valueKind: "enum",
              values: ["assistant", "participant", "system", "tool", "user"],
            },
          ],
        },
        content: {
          family: "chat-message",
          registryItems: ["chat-message"],
          states: [
            {
              attribute: "data-role",
              source: "control-ui",
              valueKind: "enum",
              values: ["assistant", "participant", "system", "tool", "user"],
            },
            {
              attribute: "data-streaming",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "edit-actions": {
          family: "chat-message",
          registryItems: ["chat-message"],
          states: [],
        },
        "edit-error": {
          family: "chat-message",
          registryItems: ["chat-message"],
          states: [],
        },
        "edit-input": {
          family: "chat-message",
          registryItems: ["chat-message"],
          states: [],
        },
        "edit-sizer": {
          family: "chat-message",
          registryItems: ["chat-message"],
          states: [],
        },
        "edit-value": {
          family: "chat-message",
          registryItems: ["chat-message"],
          states: [],
        },
        editable: {
          family: "chat-message",
          registryItems: ["chat-message"],
          states: [
            {
              attribute: "data-editing",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        footer: {
          family: "chat-message",
          registryItems: ["chat-message"],
          states: [
            {
              attribute: "data-layout",
              source: "control-ui",
              valueKind: "enum",
              values: ["bubble", "flat"],
            },
            {
              attribute: "data-role",
              source: "control-ui",
              valueKind: "enum",
              values: ["assistant", "participant", "system", "tool", "user"],
            },
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["error", "idle", "pending", "streaming"],
            },
          ],
        },
        header: {
          family: "chat-message",
          registryItems: ["chat-message"],
          states: [
            {
              attribute: "data-layout",
              source: "control-ui",
              valueKind: "enum",
              values: ["bubble", "flat"],
            },
            {
              attribute: "data-role",
              source: "control-ui",
              valueKind: "enum",
              values: ["assistant", "participant", "system", "tool", "user"],
            },
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["error", "idle", "pending", "streaming"],
            },
          ],
        },
        pending: {
          family: "chat-message",
          registryItems: ["chat-message"],
          states: [],
        },
        reaction: {
          family: "chat-message",
          registryItems: ["chat-message"],
          states: [
            {
              attribute: "data-pressed",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "reaction-emoji": {
          family: "chat-message",
          registryItems: ["chat-message"],
          states: [],
        },
        reactions: {
          family: "chat-message",
          registryItems: ["chat-message"],
          states: [
            {
              attribute: "data-layout",
              source: "control-ui",
              valueKind: "enum",
              values: ["bubble", "flat"],
            },
            {
              attribute: "data-role",
              source: "control-ui",
              valueKind: "enum",
              values: ["assistant", "participant", "system", "tool", "user"],
            },
          ],
        },
        "read-actions": {
          family: "chat-message",
          registryItems: ["chat-message"],
          states: [],
        },
        replies: {
          family: "chat-message",
          registryItems: ["chat-message"],
          states: [],
        },
        "reply-summary": {
          family: "chat-message",
          registryItems: ["chat-message"],
          states: [],
        },
        row: {
          family: "chat-message",
          registryItems: ["chat-message"],
          states: [
            {
              attribute: "data-continuation",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-density",
              source: "control-ui",
              valueKind: "enum",
              values: ["comfortable", "compact"],
            },
            {
              attribute: "data-layout",
              source: "control-ui",
              valueKind: "enum",
              values: ["bubble", "flat"],
            },
          ],
        },
        time: {
          family: "chat-message",
          registryItems: ["chat-message"],
          states: [],
        },
        "typing-dots": {
          family: "chat-message",
          registryItems: ["chat-message"],
          states: [],
        },
      },
      registryItems: ["chat-message"],
    },
    "chat-thread": {
      parts: {
        root: {
          family: "chat-layout",
          registryItems: ["chat-layout"],
          states: [
            {
              attribute: "data-at-bottom",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-chat-layout-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["thread"],
            },
          ],
        },
        "anchor-layer": {
          family: "chat-layout",
          registryItems: ["chat-layout"],
          states: [],
        },
        dock: {
          family: "chat-layout",
          registryItems: ["chat-layout"],
          states: [
            {
              attribute: "data-scroll-area-pinned",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "scroll-anchor": {
          family: "chat-layout",
          registryItems: ["chat-layout"],
          states: [
            {
              attribute: "data-busy",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-hidden",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "thread-content": {
          family: "chat-layout",
          registryItems: ["chat-layout"],
          states: [],
        },
        track: {
          family: "chat-layout",
          registryItems: ["chat-layout"],
          states: [],
        },
      },
      registryItems: ["chat-layout"],
    },
    "chat-turn": {
      parts: {
        turn: {
          family: "chat-layout",
          registryItems: ["chat-layout"],
          states: [
            {
              attribute: "data-from",
              source: "control-ui",
              valueKind: "enum",
              values: ["assistant", "user"],
            },
          ],
        },
      },
      registryItems: ["chat-layout"],
    },
    "chat-workspace": {
      parts: {
        root: {
          family: "chat-workspace",
          registryItems: ["chat-workspace"],
          states: [
            {
              attribute: "data-docked",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-expanded",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-side",
              source: "control-ui",
              valueKind: "enum",
              values: ["left", "right"],
            },
          ],
        },
        collapsible: {
          family: "chat-workspace",
          registryItems: ["chat-workspace"],
          states: [],
        },
        inset: {
          family: "chat-workspace",
          registryItems: ["chat-workspace"],
          states: [],
        },
        main: {
          family: "chat-workspace",
          registryItems: ["chat-workspace"],
          states: [],
        },
        panel: {
          family: "chat-workspace",
          registryItems: ["chat-workspace"],
          states: [],
        },
        "resize-handle": {
          family: "chat-workspace",
          registryItems: ["chat-workspace"],
          states: [],
        },
        "resize-shield": {
          family: "chat-workspace",
          registryItems: ["chat-workspace"],
          states: [],
        },
      },
      registryItems: ["chat-workspace"],
    },
    checkbox: {
      parts: {
        root: {
          family: "choice",
          registryItems: ["checkbox"],
          states: [
            {
              attribute: "data-checked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-choice-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["checkbox"],
            },
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-indeterminate",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-required",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-unchecked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        indicator: {
          family: "choice",
          registryItems: ["checkbox"],
          states: [
            {
              attribute: "data-checked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-choice-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["checkbox"],
            },
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-indeterminate",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-required",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-unchecked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["checkbox"],
    },
    "checkbox-group": {
      parts: {
        root: {
          family: "checkbox-group",
          registryItems: ["checkbox-group"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "control-ui",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-track",
              source: "control-ui",
              valueKind: "enum",
              values: ["hover", "none"],
            },
          ],
        },
        item: {
          family: "checkbox-group",
          registryItems: ["checkbox-group"],
          states: [
            {
              attribute: "data-track-item",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["checkbox-group"],
    },
    code: {
      parts: {
        root: {
          family: "code",
          registryItems: ["code"],
          states: [
            {
              attribute: "data-chrome",
              source: "control-ui",
              valueKind: "enum",
              values: ["embedded", "standalone"],
            },
            {
              attribute: "data-density",
              source: "control-ui",
              valueKind: "enum",
              values: ["compact", "default"],
            },
            {
              attribute: "data-header",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "accessible-source": {
          family: "code",
          registryItems: ["code"],
          states: [],
        },
        actions: {
          family: "code",
          registryItems: ["code"],
          states: [],
        },
        content: {
          family: "code",
          registryItems: ["code"],
          states: [],
        },
        editor: {
          family: "code",
          registryItems: ["code"],
          states: [
            {
              attribute: "data-focus-ring",
              source: "control-ui",
              valueKind: "enum",
              values: ["none"],
            },
          ],
        },
        "floating-frame": {
          family: "code",
          registryItems: ["code"],
          states: [],
        },
        grid: {
          family: "code",
          registryItems: ["code"],
          states: [
            {
              attribute: "data-density",
              source: "control-ui",
              valueKind: "enum",
              values: ["compact", "default"],
            },
          ],
        },
        gutter: {
          family: "code",
          registryItems: ["code"],
          states: [],
        },
        header: {
          family: "code",
          registryItems: ["code"],
          states: [],
        },
        "inline-frame": {
          family: "code",
          registryItems: ["code"],
          states: [],
        },
        line: {
          family: "code",
          registryItems: ["code"],
          states: [
            {
              attribute: "data-highlighted",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-index",
              source: "control-ui",
              valueKind: "open",
              values: [],
            },
          ],
        },
        title: {
          family: "code",
          registryItems: ["code"],
          states: [],
        },
      },
      registryItems: ["code"],
    },
    "code-diff": {
      parts: {
        root: {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [
            {
              attribute: "data-diff-style",
              source: "control-ui",
              valueKind: "enum",
              values: ["split", "unified"],
            },
            {
              attribute: "data-file-count",
              source: "control-ui",
              valueKind: "open",
              values: [],
            },
            {
              attribute: "data-header",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "accessible-source": {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [],
        },
        actions: {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [],
        },
        annotation: {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [],
        },
        body: {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [],
        },
        emphasis: {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [
            {
              attribute: "data-line-type",
              source: "control-ui",
              valueKind: "enum",
              values: ["add", "context", "del"],
            },
          ],
        },
        empty: {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [],
        },
        "empty-half": {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [
            {
              attribute: "data-side",
              source: "control-ui",
              valueKind: "enum",
              values: ["left", "right"],
            },
          ],
        },
        "expand-button": {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [],
        },
        expander: {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [],
        },
        "expander-label": {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [],
        },
        file: {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [
            {
              attribute: "data-file-name",
              source: "control-ui",
              valueKind: "open",
              values: [],
            },
          ],
        },
        "file-header": {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [],
        },
        "file-title": {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [],
        },
        gutter: {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [
            {
              attribute: "data-line-type",
              source: "control-ui",
              valueKind: "enum",
              values: ["add", "context", "del"],
            },
            {
              attribute: "data-selectable",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-selected",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        header: {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [],
        },
        line: {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [
            {
              attribute: "data-indicators",
              source: "control-ui",
              valueKind: "enum",
              values: ["bars", "classic"],
            },
            {
              attribute: "data-line-type",
              source: "control-ui",
              valueKind: "enum",
              values: ["add", "context", "del"],
            },
            {
              attribute: "data-selected",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-side",
              source: "control-ui",
              valueKind: "enum",
              values: ["left", "right"],
            },
          ],
        },
        "line-button": {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [],
        },
        marker: {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [
            {
              attribute: "data-line-type",
              source: "control-ui",
              valueKind: "enum",
              values: ["add", "context", "del"],
            },
          ],
        },
        "no-newline": {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [],
        },
        "revealed-row": {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [],
        },
        row: {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [],
        },
        stat: {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [],
        },
        "stat-additions": {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [],
        },
        "stat-deletions": {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [],
        },
        title: {
          family: "code-diff",
          registryItems: ["code-diff"],
          states: [],
        },
      },
      registryItems: ["code-diff"],
    },
    collapsible: {
      parts: {
        root: {
          family: "collapsible",
          registryItems: ["collapsible"],
          states: [
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["closed", "open"],
            },
          ],
        },
        content: {
          family: "collapsible",
          registryItems: ["collapsible"],
          states: [
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["closed", "open"],
            },
          ],
        },
        trigger: {
          family: "collapsible",
          registryItems: ["collapsible"],
          states: [
            {
              attribute: "data-panel-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["collapsible"],
    },
    "color-picker": {
      parts: {
        area: {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [
            {
              attribute: "data-disabled",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-dragging",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focus-ring",
              source: "control-ui",
              valueKind: "enum",
              values: ["within"],
            },
          ],
        },
        "area-brightness": {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        "area-color": {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        "area-contrast": {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        "area-contrast-fail": {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        "area-contrast-threshold": {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        "area-saturation": {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        "area-thumb": {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        channel: {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        "channel-label": {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        channels: {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        content: {
          family: "popup",
          registryItems: ["color-picker"],
          states: [
            {
              attribute: "data-align",
              source: "external",
              valueKind: "enum",
              values: ["center", "end", "start"],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-instant",
              source: "external",
              valueKind: "enum",
              values: ["click", "dismiss", "focus", "trigger-change"],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["color-picker"],
            },
            {
              attribute: "data-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        contrast: {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        "contrast-fix": {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        "contrast-level": {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [
            {
              attribute: "data-passing",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "contrast-ratio": {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        "eye-dropper": {
          registryItems: ["color-picker"],
          states: [],
        },
        format: {
          registryItems: ["color-picker"],
          states: [],
        },
        input: {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        output: {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        "output-checker": {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        "output-color": {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        "output-swatch": {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        "output-value": {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        panel: {
          family: "popup",
          registryItems: ["color-picker"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["color-picker"],
            },
            {
              attribute: "data-popup-static",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        positioner: {
          family: "popup",
          registryItems: ["color-picker"],
          states: [
            {
              attribute: "data-align",
              source: "external",
              valueKind: "enum",
              values: ["center", "end", "start"],
            },
            {
              attribute: "data-anchor-hidden",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["color-picker"],
            },
            {
              attribute: "data-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
          ],
        },
        slider: {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-dragging",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "slider-thumb": {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-dragging",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focus-ring",
              source: "control-ui",
              valueKind: "enum",
              values: ["within"],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-index",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "slider-track": {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-dragging",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        swatch: {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [
            {
              attribute: "data-selected",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "swatch-checker": {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        "swatch-color": {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        swatches: {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        "swatches-group": {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        "swatches-label": {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        trigger: {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [
            {
              attribute: "data-disabled",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-pressed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "trigger-checker": {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        "trigger-color": {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
        wheel: {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [
            {
              attribute: "data-disabled",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-dragging",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focus-ring",
              source: "control-ui",
              valueKind: "enum",
              values: ["within"],
            },
          ],
        },
        "wheel-thumb": {
          family: "color-picker",
          registryItems: ["color-picker"],
          states: [],
        },
      },
      registryItems: ["color-picker"],
    },
    combobox: {
      parts: {
        content: {
          family: "popup",
          registryItems: ["combobox"],
          states: [
            {
              attribute: "data-align",
              source: "external",
              valueKind: "enum",
              values: ["center", "end", "start"],
            },
            {
              attribute: "data-anchor-hidden",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-empty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["combobox"],
            },
            {
              attribute: "data-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        empty: {
          family: "popup",
          registryItems: ["combobox"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["combobox"],
            },
          ],
        },
        group: {
          family: "field",
          registryItems: ["combobox"],
          states: [
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["combobox"],
            },
          ],
        },
        "group-label": {
          family: "popup",
          registryItems: ["combobox"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["combobox"],
            },
          ],
        },
        icon: {
          family: "field",
          registryItems: ["combobox"],
          states: [
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["combobox"],
            },
          ],
        },
        input: {
          family: "field",
          registryItems: ["combobox"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["combobox"],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-list-empty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
            {
              attribute: "data-pressed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-required",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["lg", "md", "sm", "xs"],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "input-group": {
          family: "field",
          registryItems: ["combobox"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["combobox"],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-list-empty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-placeholder",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
            {
              attribute: "data-pressed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        item: {
          family: "popup",
          registryItems: ["combobox"],
          states: [
            {
              attribute: "data-disabled",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-highlighted",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["combobox"],
            },
            {
              attribute: "data-selected",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "item-indicator": {
          family: "popup",
          registryItems: ["combobox"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["combobox"],
            },
          ],
        },
        "item-text": {
          family: "popup",
          registryItems: ["combobox"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["combobox"],
            },
          ],
        },
        list: {
          family: "popup",
          registryItems: ["combobox"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["combobox"],
            },
          ],
        },
        positioner: {
          family: "popup",
          registryItems: ["combobox"],
          states: [
            {
              attribute: "data-align",
              source: "external",
              valueKind: "enum",
              values: ["center", "end", "start"],
            },
            {
              attribute: "data-anchor-hidden",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-empty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["combobox"],
            },
            {
              attribute: "data-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
          ],
        },
        trigger: {
          family: "field",
          registryItems: ["combobox"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["combobox"],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-list-empty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-placeholder",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
            {
              attribute: "data-pressed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-required",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["combobox"],
    },
    command: {
      parts: {
        root: {
          family: "popup",
          registryItems: ["command"],
          states: [
            {
              attribute: "data-chrome",
              source: "control-ui",
              valueKind: "enum",
              values: ["embedded", "standalone"],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["command"],
            },
            {
              attribute: "data-popup-static",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "dialog-root": {
          family: "popup",
          registryItems: ["command"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["command"],
            },
          ],
        },
        empty: {
          family: "popup",
          registryItems: ["command"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["command"],
            },
          ],
        },
        group: {
          family: "popup",
          registryItems: ["command"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["command"],
            },
          ],
        },
        input: {
          family: "popup",
          registryItems: ["command"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["command"],
            },
          ],
        },
        "input-icon": {
          family: "popup",
          registryItems: ["command"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["command"],
            },
          ],
        },
        "input-wrapper": {
          family: "popup",
          registryItems: ["command"],
          states: [
            {
              attribute: "data-focus-ring",
              source: "control-ui",
              valueKind: "enum",
              values: ["none"],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["command"],
            },
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["lg"],
            },
          ],
        },
        item: {
          family: "popup",
          registryItems: ["command"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["command"],
            },
            {
              attribute: "data-selected",
              source: "external",
              valueKind: "enum",
              values: ["false", "true"],
            },
          ],
        },
        "item-content": {
          family: "popup",
          registryItems: ["command"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["command"],
            },
          ],
        },
        "item-description": {
          family: "popup",
          registryItems: ["command"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["command"],
            },
          ],
        },
        "item-title": {
          family: "popup",
          registryItems: ["command"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["command"],
            },
          ],
        },
        list: {
          family: "popup",
          registryItems: ["command"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["command"],
            },
          ],
        },
        loading: {
          family: "popup",
          registryItems: ["command"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["command"],
            },
          ],
        },
        separator: {
          family: "popup",
          registryItems: ["command"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["command"],
            },
          ],
        },
        shortcut: {
          family: "popup",
          registryItems: ["command"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["command"],
            },
          ],
        },
      },
      registryItems: ["command"],
    },
    context: {
      parts: {
        root: {
          family: "context",
          registryItems: ["context"],
          states: [
            {
              attribute: "data-status",
              source: "control-ui",
              valueKind: "enum",
              values: ["normal", "over-limit", "unavailable"],
            },
          ],
        },
        content: {
          family: "context",
          registryItems: ["context"],
          states: [],
        },
        "content-grid": {
          family: "context",
          registryItems: ["context"],
          states: [],
        },
        description: {
          family: "context",
          registryItems: ["context"],
          states: [],
        },
        graph: {
          family: "context",
          registryItems: ["context"],
          states: [
            {
              attribute: "data-status",
              source: "control-ui",
              valueKind: "enum",
              values: ["normal", "over-limit", "unavailable"],
            },
          ],
        },
        header: {
          family: "context",
          registryItems: ["context"],
          states: [],
        },
        legend: {
          family: "context",
          registryItems: ["context"],
          states: [],
        },
        "legend-description": {
          family: "context",
          registryItems: ["context"],
          states: [],
        },
        "legend-indicator": {
          family: "context",
          registryItems: ["context"],
          states: [
            {
              attribute: "data-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["cache", "message", "other", "reasoning", "source", "system", "tool"],
            },
          ],
        },
        "legend-item": {
          family: "context",
          registryItems: ["context"],
          states: [
            {
              attribute: "data-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["cache", "message", "other", "reasoning", "source", "system", "tool"],
            },
            {
              attribute: "data-tone",
              source: "control-ui",
              valueKind: "enum",
              values: ["available", "over-limit"],
            },
          ],
        },
        "legend-label": {
          family: "context",
          registryItems: ["context"],
          states: [],
        },
        "legend-value": {
          family: "context",
          registryItems: ["context"],
          states: [],
        },
        "limit-marker": {
          family: "context",
          registryItems: ["context"],
          states: [],
        },
        overage: {
          family: "context",
          registryItems: ["context"],
          states: [],
        },
        segment: {
          family: "context",
          registryItems: ["context"],
          states: [
            {
              attribute: "data-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["cache", "message", "other", "reasoning", "source", "system", "tool"],
            },
          ],
        },
        summary: {
          family: "context",
          registryItems: ["context"],
          states: [
            {
              attribute: "data-status",
              source: "control-ui",
              valueKind: "enum",
              values: ["normal", "over-limit", "unavailable"],
            },
          ],
        },
        "summary-value": {
          family: "context",
          registryItems: ["context"],
          states: [],
        },
        title: {
          family: "context",
          registryItems: ["context"],
          states: [],
        },
        track: {
          family: "context",
          registryItems: ["context"],
          states: [],
        },
        trigger: {
          family: "context",
          registryItems: ["context"],
          states: [
            {
              attribute: "data-status",
              source: "control-ui",
              valueKind: "enum",
              values: ["normal", "over-limit", "unavailable"],
            },
          ],
        },
        "trigger-indicator": {
          family: "context",
          registryItems: ["context"],
          states: [
            {
              attribute: "data-status",
              source: "control-ui",
              valueKind: "enum",
              values: ["normal", "over-limit", "unavailable"],
            },
          ],
        },
        "trigger-label": {
          family: "context",
          registryItems: ["context"],
          states: [],
        },
        "trigger-track": {
          family: "context",
          registryItems: ["context"],
          states: [
            {
              attribute: "data-status",
              source: "control-ui",
              valueKind: "enum",
              values: ["normal", "over-limit", "unavailable"],
            },
          ],
        },
        "trigger-value": {
          family: "context",
          registryItems: ["context"],
          states: [
            {
              attribute: "data-status",
              source: "control-ui",
              valueKind: "enum",
              values: ["normal", "over-limit", "unavailable"],
            },
          ],
        },
      },
      registryItems: ["context"],
    },
    "context-menu": {
      parts: {
        "checkbox-item": {
          family: "popup",
          registryItems: ["context-menu"],
          states: [
            {
              attribute: "data-checked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-highlighted",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["context-menu"],
            },
            {
              attribute: "data-unchecked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        content: {
          family: "popup",
          registryItems: ["context-menu"],
          states: [
            {
              attribute: "data-align",
              source: "external",
              valueKind: "enum",
              values: ["center", "end", "start"],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-instant",
              source: "external",
              valueKind: "enum",
              values: ["click", "dismiss", "group", "trigger-change"],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["context-menu"],
            },
            {
              attribute: "data-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        group: {
          family: "popup",
          registryItems: ["context-menu"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["context-menu"],
            },
          ],
        },
        item: {
          family: "popup",
          registryItems: ["context-menu"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-highlighted",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-inset",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["context-menu"],
            },
            {
              attribute: "data-tone",
              source: "control-ui",
              valueKind: "enum",
              values: ["danger", "neutral"],
            },
          ],
        },
        "item-indicator": {
          family: "popup",
          registryItems: ["context-menu"],
          states: [
            {
              attribute: "data-checked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["context-menu"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-unchecked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        label: {
          family: "popup",
          registryItems: ["context-menu"],
          states: [
            {
              attribute: "data-inset",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["context-menu"],
            },
          ],
        },
        "radio-group": {
          family: "popup",
          registryItems: ["context-menu"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["context-menu"],
            },
          ],
        },
        "radio-indicator": {
          family: "popup",
          registryItems: ["context-menu"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["context-menu"],
            },
          ],
        },
        "radio-item": {
          family: "popup",
          registryItems: ["context-menu"],
          states: [
            {
              attribute: "data-checked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-highlighted",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["context-menu"],
            },
            {
              attribute: "data-unchecked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        separator: {
          family: "popup",
          registryItems: ["context-menu"],
          states: [
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["context-menu"],
            },
          ],
        },
        shortcut: {
          family: "popup",
          registryItems: ["context-menu"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["context-menu"],
            },
          ],
        },
        "sub-content": {
          family: "popup",
          registryItems: ["context-menu"],
          states: [
            {
              attribute: "data-align",
              source: "external",
              valueKind: "enum",
              values: ["center", "end", "start"],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-instant",
              source: "external",
              valueKind: "enum",
              values: ["click", "dismiss", "group", "trigger-change"],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["context-menu"],
            },
            {
              attribute: "data-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "sub-trigger": {
          family: "popup",
          registryItems: ["context-menu"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-highlighted",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-inset",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["context-menu"],
            },
            {
              attribute: "data-popup-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "sub-trigger-indicator": {
          family: "popup",
          registryItems: ["context-menu"],
          states: [
            {
              attribute: "data-icon-dir",
              source: "control-ui",
              valueKind: "enum",
              values: ["inline"],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["context-menu"],
            },
          ],
        },
        trigger: {
          family: "popup",
          registryItems: ["context-menu"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["context-menu"],
            },
            {
              attribute: "data-popup-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-pressed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["context-menu"],
    },
    dialog: {
      parts: {
        backdrop: {
          family: "popup",
          registryItems: ["dialog"],
          states: [
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["dialog"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        body: {
          family: "popup",
          registryItems: ["dialog"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["dialog"],
            },
          ],
        },
        content: {
          family: "popup",
          registryItems: ["dialog"],
          states: [
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-nested",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-nested-dialog-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["dialog"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        description: {
          family: "popup",
          registryItems: ["dialog"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["dialog"],
            },
          ],
        },
        footer: {
          family: "popup",
          registryItems: ["dialog"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["dialog"],
            },
          ],
        },
        header: {
          family: "popup",
          registryItems: ["dialog"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["dialog"],
            },
          ],
        },
        title: {
          family: "popup",
          registryItems: ["dialog"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["dialog"],
            },
          ],
        },
        trigger: {
          registryItems: ["dialog"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["dialog"],
            },
            {
              attribute: "data-popup-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["dialog"],
    },
    "dockable-panel": {
      parts: {
        root: {
          family: "dockable-panel",
          registryItems: ["dockable-panel"],
          states: [
            {
              attribute: "data-dragging",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-placement",
              source: "control-ui",
              valueKind: "enum",
              values: ["left", "right"],
            },
          ],
        },
        actions: {
          family: "dockable-panel",
          registryItems: ["dockable-panel"],
          states: [],
        },
        content: {
          family: "dockable-panel",
          registryItems: ["dockable-panel"],
          states: [
            {
              attribute: "data-padding",
              source: "control-ui",
              valueKind: "enum",
              values: ["default", "none"],
            },
          ],
        },
        "drag-button": {
          family: "dockable-panel",
          registryItems: ["dockable-panel"],
          states: [],
        },
        "drag-handle": {
          family: "dockable-panel",
          registryItems: ["dockable-panel"],
          states: [],
        },
        "drop-zone": {
          family: "dockable-panel",
          registryItems: ["dockable-panel"],
          states: [
            {
              attribute: "data-active",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-side",
              source: "control-ui",
              valueKind: "enum",
              values: ["left", "right"],
            },
          ],
        },
        header: {
          family: "dockable-panel",
          registryItems: ["dockable-panel"],
          states: [],
        },
        title: {
          family: "dockable-panel",
          registryItems: ["dockable-panel"],
          states: [],
        },
      },
      registryItems: ["dockable-panel"],
    },
    drawer: {
      parts: {
        backdrop: {
          family: "popup",
          registryItems: ["drawer"],
          states: [
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["drawer"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        body: {
          family: "popup",
          registryItems: ["drawer"],
          states: [
            {
              attribute: "data-padding",
              source: "control-ui",
              valueKind: "enum",
              values: ["default", "none"],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["drawer"],
            },
          ],
        },
        close: {
          registryItems: ["drawer"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["drawer"],
            },
          ],
        },
        content: {
          family: "popup",
          registryItems: ["drawer"],
          states: [
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-expanded",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-nested-drawer-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-nested-drawer-swiping",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["drawer"],
            },
            {
              attribute: "data-side",
              source: "control-ui",
              valueKind: "enum",
              values: ["bottom", "left", "right", "top"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-surface-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["background", "card"],
            },
            {
              attribute: "data-swipe-direction",
              source: "external",
              valueKind: "enum",
              values: ["down", "left", "right", "up"],
            },
            {
              attribute: "data-swipe-dismiss",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-swiping",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["edge", "floating"],
            },
          ],
        },
        description: {
          family: "popup",
          registryItems: ["drawer"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["drawer"],
            },
          ],
        },
        footer: {
          family: "popup",
          registryItems: ["drawer"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["drawer"],
            },
          ],
        },
        handle: {
          family: "popup",
          registryItems: ["drawer"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["drawer"],
            },
          ],
        },
        header: {
          family: "popup",
          registryItems: ["drawer"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["drawer"],
            },
          ],
        },
        title: {
          family: "popup",
          registryItems: ["drawer"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["drawer"],
            },
          ],
        },
        trigger: {
          registryItems: ["drawer"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["drawer"],
            },
          ],
        },
        viewport: {
          family: "popup",
          registryItems: ["drawer"],
          states: [
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-nested",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["drawer"],
            },
            {
              attribute: "data-side",
              source: "control-ui",
              valueKind: "enum",
              values: ["bottom", "left", "right", "top"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["edge", "floating"],
            },
          ],
        },
      },
      registryItems: ["drawer"],
    },
    "dropdown-menu": {
      parts: {
        "checkbox-item": {
          family: "popup",
          registryItems: ["dropdown-menu"],
          states: [
            {
              attribute: "data-checked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-highlighted",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-unchecked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        content: {
          family: "popup",
          registryItems: ["dropdown-menu"],
          states: [
            {
              attribute: "data-align",
              source: "external",
              valueKind: "enum",
              values: ["center", "end", "start"],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-instant",
              source: "external",
              valueKind: "enum",
              values: ["click", "dismiss", "group", "trigger-change"],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        group: {
          family: "popup",
          registryItems: ["dropdown-menu"],
          states: [],
        },
        item: {
          family: "popup",
          registryItems: ["dropdown-menu"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-highlighted",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-inset",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-tone",
              source: "control-ui",
              valueKind: "enum",
              values: ["danger", "neutral"],
            },
          ],
        },
        "item-indicator": {
          family: "popup",
          registryItems: ["dropdown-menu"],
          states: [
            {
              attribute: "data-checked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-unchecked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        label: {
          family: "popup",
          registryItems: ["dropdown-menu"],
          states: [
            {
              attribute: "data-inset",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "radio-group": {
          family: "popup",
          registryItems: ["dropdown-menu"],
          states: [],
        },
        "radio-item": {
          family: "popup",
          registryItems: ["dropdown-menu"],
          states: [
            {
              attribute: "data-checked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-highlighted",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-unchecked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        separator: {
          family: "popup",
          registryItems: ["dropdown-menu"],
          states: [
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
          ],
        },
        shortcut: {
          family: "popup",
          registryItems: ["dropdown-menu"],
          states: [],
        },
        "sub-content": {
          registryItems: ["dropdown-menu"],
          states: [],
        },
        "sub-trigger": {
          family: "popup",
          registryItems: ["dropdown-menu"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-highlighted",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-inset",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "sub-trigger-indicator": {
          family: "popup",
          registryItems: ["dropdown-menu"],
          states: [
            {
              attribute: "data-icon-dir",
              source: "control-ui",
              valueKind: "enum",
              values: ["inline"],
            },
          ],
        },
        trigger: {
          family: "button",
          registryItems: ["dropdown-menu"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-icon-only",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-pressed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-shape",
              source: "control-ui",
              valueKind: "enum",
              values: ["default"],
            },
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["lg", "md", "sm", "xs"],
            },
            {
              attribute: "data-tone",
              source: "control-ui",
              valueKind: "enum",
              values: ["neutral"],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["ghost", "solid", "surface"],
            },
          ],
        },
      },
      registryItems: ["dropdown-menu"],
    },
    dropzone: {
      parts: {
        root: {
          family: "dropzone",
          registryItems: ["dropzone"],
          states: [
            {
              attribute: "data-disabled",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-empty",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["default", "sm"],
            },
          ],
        },
        area: {
          family: "dropzone",
          registryItems: ["dropzone"],
          states: [
            {
              attribute: "data-disabled",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["accept", "idle", "processing", "reject", "unknown"],
            },
          ],
        },
        feedback: {
          family: "dropzone",
          registryItems: ["dropzone"],
          states: [],
        },
        "feedback-icon": {
          family: "dropzone",
          registryItems: ["dropzone"],
          states: [],
        },
        "feedback-message": {
          family: "dropzone",
          registryItems: ["dropzone"],
          states: [],
        },
        "feedback-spinner": {
          family: "dropzone",
          registryItems: ["dropzone"],
          states: [
            {
              attribute: "data-motion-essential",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        file: {
          family: "dropzone",
          registryItems: ["dropzone"],
          states: [],
        },
        "file-list": {
          family: "dropzone",
          registryItems: ["dropzone"],
          states: [
            {
              attribute: "data-empty",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        input: {
          family: "dropzone",
          registryItems: ["dropzone"],
          states: [],
        },
        overlay: {
          family: "dropzone",
          registryItems: ["dropzone"],
          states: [
            {
              attribute: "data-active",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-scope",
              source: "control-ui",
              valueKind: "enum",
              values: ["global", "local"],
            },
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["accept", "idle", "processing", "reject", "unknown"],
            },
          ],
        },
        rejection: {
          family: "dropzone",
          registryItems: ["dropzone"],
          states: [],
        },
        "rejection-list": {
          family: "dropzone",
          registryItems: ["dropzone"],
          states: [
            {
              attribute: "data-empty",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        status: {
          family: "dropzone",
          registryItems: ["dropzone"],
          states: [
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["accept", "idle", "processing", "reject", "unknown"],
            },
          ],
        },
        trigger: {
          family: "dropzone",
          registryItems: ["dropzone"],
          states: [
            {
              attribute: "data-disabled",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["accept", "idle", "processing", "reject", "unknown"],
            },
          ],
        },
      },
      registryItems: ["dropzone"],
    },
    "dynamic-notification": {
      parts: {
        root: {
          family: "dynamic-notification",
          registryItems: ["dynamic-notification"],
          states: [
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["collapsed", "expanded", "thinking"],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["glass", "liquid", "surface"],
            },
          ],
        },
        close: {
          registryItems: ["dynamic-notification"],
          states: [
            {
              attribute: "data-dynamic-notification-close",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        content: {
          family: "dynamic-notification",
          registryItems: ["dynamic-notification"],
          states: [],
        },
        glass: {
          family: "dynamic-notification",
          registryItems: ["dynamic-notification"],
          states: [],
        },
        indicator: {
          family: "dynamic-notification",
          registryItems: ["dynamic-notification"],
          states: [],
        },
        island: {
          family: "dynamic-notification",
          registryItems: ["dynamic-notification"],
          states: [
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["collapsed", "expanded", "thinking"],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["glass", "liquid", "surface"],
            },
          ],
        },
        liquid: {
          family: "dynamic-notification",
          registryItems: ["dynamic-notification"],
          states: [],
        },
        message: {
          family: "dynamic-notification",
          registryItems: ["dynamic-notification"],
          states: [],
        },
        pill: {
          family: "dynamic-notification",
          registryItems: ["dynamic-notification"],
          states: [],
        },
        reply: {
          family: "dynamic-notification",
          registryItems: ["dynamic-notification"],
          states: [],
        },
        "reply-error": {
          family: "dynamic-notification",
          registryItems: ["dynamic-notification"],
          states: [],
        },
        "reply-input": {
          family: "dynamic-notification",
          registryItems: ["dynamic-notification"],
          states: [],
        },
        "reply-submit": {
          registryItems: ["dynamic-notification"],
          states: [
            {
              attribute: "data-dynamic-notification-submit",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        title: {
          family: "dynamic-notification",
          registryItems: ["dynamic-notification"],
          states: [],
        },
        word: {
          family: "dynamic-notification",
          registryItems: ["dynamic-notification"],
          states: [],
        },
      },
      registryItems: ["dynamic-notification"],
    },
    "emoji-icon-picker": {
      parts: {
        root: {
          family: "tabs",
          registryItems: ["emoji-picker"],
          states: [],
        },
      },
      registryItems: ["emoji-picker"],
    },
    "emoji-picker": {
      parts: {
        root: {
          family: "emoji-picker",
          registryItems: ["emoji-picker"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["reactions"],
            },
          ],
        },
        categories: {
          family: "emoji-picker",
          registryItems: ["emoji-picker"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
          ],
        },
        category: {
          family: "emoji-picker",
          registryItems: ["emoji-picker"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focusable",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
          ],
        },
        "category-header": {
          family: "emoji-picker",
          registryItems: ["emoji-picker"],
          states: [],
        },
        content: {
          family: "emoji-picker",
          registryItems: ["emoji-picker"],
          states: [],
        },
        emoji: {
          family: "emoji-picker",
          registryItems: ["emoji-picker"],
          states: [
            {
              attribute: "data-active",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focusable",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
          ],
        },
        empty: {
          family: "emoji-picker",
          registryItems: ["emoji-picker"],
          states: [],
        },
        error: {
          family: "emoji-picker",
          registryItems: ["emoji-picker"],
          states: [],
        },
        "error-retry": {
          family: "emoji-picker",
          registryItems: ["emoji-picker"],
          states: [],
        },
        footer: {
          family: "emoji-picker",
          registryItems: ["emoji-picker"],
          states: [],
        },
        "footer-emoji": {
          family: "emoji-picker",
          registryItems: ["emoji-picker"],
          states: [],
        },
        "footer-label": {
          family: "emoji-picker",
          registryItems: ["emoji-picker"],
          states: [],
        },
        "footer-placeholder": {
          family: "emoji-picker",
          registryItems: ["emoji-picker"],
          states: [],
        },
        list: {
          family: "emoji-picker",
          registryItems: ["emoji-picker"],
          states: [],
        },
        loading: {
          family: "emoji-picker",
          registryItems: ["emoji-picker"],
          states: [],
        },
        recent: {
          family: "emoji-picker",
          registryItems: ["emoji-picker"],
          states: [],
        },
        "recent-grid": {
          registryItems: ["emoji-picker"],
          states: [],
        },
        "recent-label": {
          family: "emoji-picker",
          registryItems: ["emoji-picker"],
          states: [],
        },
        row: {
          family: "emoji-picker",
          registryItems: ["emoji-picker"],
          states: [],
        },
        search: {
          family: "emoji-picker",
          registryItems: ["emoji-picker"],
          states: [],
        },
        "search-icon": {
          family: "emoji-picker",
          registryItems: ["emoji-picker"],
          states: [],
        },
        "search-input": {
          family: "emoji-picker",
          registryItems: ["emoji-picker"],
          states: [],
        },
        "skin-tone": {
          family: "emoji-picker",
          registryItems: ["emoji-picker"],
          states: [],
        },
      },
      registryItems: ["emoji-picker"],
    },
    empty: {
      parts: {
        root: {
          family: "empty",
          registryItems: ["empty"],
          states: [
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["default", "outline"],
            },
          ],
        },
        content: {
          family: "empty",
          registryItems: ["empty"],
          states: [],
        },
        description: {
          family: "empty",
          registryItems: ["empty"],
          states: [],
        },
        header: {
          family: "empty",
          registryItems: ["empty"],
          states: [],
        },
        media: {
          family: "empty",
          registryItems: ["empty"],
          states: [],
        },
        title: {
          family: "empty",
          registryItems: ["empty"],
          states: [],
        },
      },
      registryItems: ["empty"],
    },
    field: {
      parts: {
        root: {
          family: "field",
          registryItems: ["field"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["field"],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "control-ui",
              valueKind: "enum",
              values: ["horizontal", "responsive", "vertical"],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        content: {
          family: "field",
          registryItems: ["field"],
          states: [
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["field"],
            },
          ],
        },
        control: {
          family: "field",
          registryItems: ["field"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["field"],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["md"],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        description: {
          family: "field",
          registryItems: ["field"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["field"],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        error: {
          family: "field",
          registryItems: ["field"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["field"],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "error-reserve": {
          family: "field",
          registryItems: ["field"],
          states: [
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["field"],
            },
          ],
        },
        group: {
          family: "field",
          registryItems: ["field"],
          states: [
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["field"],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["card", "default"],
            },
          ],
        },
        item: {
          family: "field",
          registryItems: ["field"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["field"],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        label: {
          family: "field",
          registryItems: ["field"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["field"],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focus-ring",
              source: "control-ui",
              valueKind: "enum",
              values: ["within"],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["card", "default"],
            },
          ],
        },
        legend: {
          family: "field",
          registryItems: ["field"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["field"],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["default", "section"],
            },
          ],
        },
        separator: {
          family: "field",
          registryItems: ["field"],
          states: [
            {
              attribute: "data-content",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["field"],
            },
          ],
        },
        "separator-content": {
          family: "field",
          registryItems: ["field"],
          states: [
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["field"],
            },
          ],
        },
        set: {
          family: "field",
          registryItems: ["field"],
          states: [
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["field"],
            },
          ],
        },
        title: {
          family: "field",
          registryItems: ["field"],
          states: [
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["field"],
            },
          ],
        },
      },
      registryItems: ["field"],
    },
    "filter-bar": {
      parts: {
        root: {
          family: "filter-bar",
          registryItems: ["filter-bar"],
          states: [
            {
              attribute: "data-disabled",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "add-button": {
          registryItems: ["filter-bar"],
          states: [],
        },
        chip: {
          family: "filter-bar",
          registryItems: ["filter-bar"],
          states: [
            {
              attribute: "data-draft",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        clear: {
          registryItems: ["filter-bar"],
          states: [],
        },
        exit: {
          family: "filter-bar",
          registryItems: ["filter-bar"],
          states: [],
        },
        input: {
          family: "filter-bar",
          registryItems: ["filter-bar"],
          states: [],
        },
        remove: {
          family: "filter-bar",
          registryItems: ["filter-bar"],
          states: [],
        },
        segment: {
          family: "filter-bar",
          registryItems: ["filter-bar"],
          states: [],
        },
      },
      registryItems: ["filter-bar"],
    },
    flow: {
      parts: {
        root: {
          family: "flow",
          registryItems: ["flow"],
          states: [],
        },
        controls: {
          family: "flow",
          registryItems: ["flow"],
          states: [],
        },
        edge: {
          family: "flow",
          registryItems: ["flow"],
          states: [
            {
              attribute: "data-dashed",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "edge-label": {
          family: "flow",
          registryItems: ["flow"],
          states: [],
        },
        "edge-label-chip": {
          family: "flow",
          registryItems: ["flow"],
          states: [],
        },
        handle: {
          family: "flow",
          registryItems: ["flow"],
          states: [],
        },
        node: {
          family: "flow",
          registryItems: ["flow"],
          states: [
            {
              attribute: "data-selected",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "node-body": {
          family: "flow",
          registryItems: ["flow"],
          states: [],
        },
        "node-header": {
          family: "flow",
          registryItems: ["flow"],
          states: [],
        },
        panel: {
          family: "flow",
          registryItems: ["flow"],
          states: [],
        },
      },
      registryItems: ["flow"],
    },
    form: {
      parts: {
        root: {
          family: "field",
          registryItems: ["form"],
          states: [
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["form"],
            },
          ],
        },
      },
      registryItems: ["form"],
    },
    "gradient-editor": {
      parts: {
        root: {
          family: "gradient-editor",
          registryItems: ["color-picker"],
          states: [
            {
              attribute: "data-disabled",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        preview: {
          family: "gradient-editor",
          registryItems: ["color-picker"],
          states: [],
        },
        stop: {
          family: "gradient-editor",
          registryItems: ["color-picker"],
          states: [
            {
              attribute: "data-readonly",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-selected",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        track: {
          family: "gradient-editor",
          registryItems: ["color-picker"],
          states: [
            {
              attribute: "data-readonly",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "value-row": {
          family: "gradient-editor",
          registryItems: ["color-picker"],
          states: [],
        },
      },
      registryItems: ["color-picker"],
    },
    "hover-card": {
      parts: {
        content: {
          family: "popup",
          registryItems: ["hover-card"],
          states: [
            {
              attribute: "data-align",
              source: "external",
              valueKind: "enum",
              values: ["center", "end", "start"],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["hover-card"],
            },
            {
              attribute: "data-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        positioner: {
          family: "popup",
          registryItems: ["hover-card"],
          states: [
            {
              attribute: "data-align",
              source: "external",
              valueKind: "enum",
              values: ["center", "end", "start"],
            },
            {
              attribute: "data-anchor-hidden",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["hover-card"],
            },
            {
              attribute: "data-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
          ],
        },
        trigger: {
          registryItems: ["hover-card"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["hover-card"],
            },
            {
              attribute: "data-popup-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["hover-card"],
    },
    "icon-picker": {
      parts: {
        root: {
          family: "icon-picker",
          registryItems: ["icon-picker"],
          states: [],
        },
        color: {
          family: "icon-picker",
          registryItems: ["icon-picker"],
          states: [
            {
              attribute: "data-checked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-required",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-unchecked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        colors: {
          family: "icon-picker",
          registryItems: ["icon-picker"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        content: {
          family: "icon-picker",
          registryItems: ["icon-picker"],
          states: [],
        },
        empty: {
          family: "icon-picker",
          registryItems: ["icon-picker"],
          states: [],
        },
        grid: {
          family: "icon-picker",
          registryItems: ["icon-picker"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
          ],
        },
        icon: {
          family: "icon-picker",
          registryItems: ["icon-picker"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focusable",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
          ],
        },
      },
      registryItems: ["icon-picker"],
    },
    "infinite-canvas": {
      parts: {
        root: {
          family: "infinite-canvas",
          registryItems: ["infinite-canvas"],
          states: [
            {
              attribute: "data-chrome",
              source: "control-ui",
              valueKind: "enum",
              values: ["embedded", "standalone"],
            },
            {
              attribute: "data-easing",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-grid",
              source: "control-ui",
              valueKind: "enum",
              values: ["dots", "none"],
            },
            {
              attribute: "data-moving",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-pan-ready",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-panning",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        content: {
          family: "infinite-canvas",
          registryItems: ["infinite-canvas"],
          states: [
            {
              attribute: "data-scale",
              source: "control-ui",
              valueKind: "open",
              values: [],
            },
          ],
        },
        controls: {
          family: "infinite-canvas",
          registryItems: ["infinite-canvas"],
          states: [],
        },
        item: {
          family: "infinite-canvas",
          registryItems: ["infinite-canvas"],
          states: [
            {
              attribute: "data-dragging",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["infinite-canvas"],
    },
    "inline-attachment": {
      parts: {
        root: {
          family: "inline-attachment",
          registryItems: ["inline-attachment"],
          states: [
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["error", "pending", "ready"],
            },
          ],
        },
        action: {
          family: "inline-attachment",
          registryItems: ["inline-attachment"],
          states: [],
        },
        actions: {
          family: "inline-attachment",
          registryItems: ["inline-attachment"],
          states: [],
        },
        content: {
          family: "inline-attachment",
          registryItems: ["inline-attachment"],
          states: [],
        },
        description: {
          family: "inline-attachment",
          registryItems: ["inline-attachment"],
          states: [],
        },
        document: {
          family: "inline-attachment",
          registryItems: ["inline-attachment"],
          states: [],
        },
        "document-heading": {
          family: "inline-attachment",
          registryItems: ["inline-attachment"],
          states: [],
        },
        "document-line": {
          family: "inline-attachment",
          registryItems: ["inline-attachment"],
          states: [
            {
              attribute: "data-width",
              source: "control-ui",
              valueKind: "enum",
              values: ["long", "longest", "medium", "short"],
            },
          ],
        },
        "document-sheet": {
          family: "inline-attachment",
          registryItems: ["inline-attachment"],
          states: [],
        },
        "document-stamp": {
          family: "inline-attachment",
          registryItems: ["inline-attachment"],
          states: [],
        },
        image: {
          family: "inline-attachment",
          registryItems: ["inline-attachment"],
          states: [],
        },
        "media-image": {
          family: "inline-attachment",
          registryItems: ["inline-attachment"],
          states: [],
        },
        placeholder: {
          family: "inline-attachment",
          registryItems: ["inline-attachment"],
          states: [],
        },
        title: {
          family: "inline-attachment",
          registryItems: ["inline-attachment"],
          states: [],
        },
      },
      registryItems: ["inline-attachment"],
    },
    "inline-citation": {
      parts: {
        root: {
          family: "inline-citation",
          registryItems: ["inline-citation"],
          states: [],
        },
        content: {
          registryItems: ["inline-citation"],
          states: [
            {
              attribute: "data-slide",
              source: "control-ui",
              valueKind: "enum",
              values: ["scope"],
            },
          ],
        },
        favicon: {
          registryItems: ["inline-citation"],
          states: [],
        },
        favicons: {
          family: "inline-citation",
          registryItems: ["inline-citation"],
          states: [],
        },
        label: {
          family: "inline-citation",
          registryItems: ["inline-citation"],
          states: [],
        },
        navigation: {
          family: "inline-citation",
          registryItems: ["inline-citation"],
          states: [],
        },
        next: {
          registryItems: ["inline-citation"],
          states: [],
        },
        position: {
          family: "inline-citation",
          registryItems: ["inline-citation"],
          states: [],
        },
        previous: {
          registryItems: ["inline-citation"],
          states: [],
        },
        source: {
          family: "inline-citation",
          registryItems: ["inline-citation"],
          states: [
            {
              attribute: "data-activation-direction",
              source: "control-ui",
              valueKind: "enum",
              values: ["left", "right"],
            },
            {
              attribute: "data-ending-style",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-slide",
              source: "control-ui",
              valueKind: "enum",
              values: ["panel"],
            },
            {
              attribute: "data-starting-style",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "source-description": {
          family: "inline-citation",
          registryItems: ["inline-citation"],
          states: [],
        },
        "source-external-icon": {
          family: "inline-citation",
          registryItems: ["inline-citation"],
          states: [],
        },
        "source-favicon": {
          registryItems: ["inline-citation"],
          states: [],
        },
        "source-header": {
          family: "inline-citation",
          registryItems: ["inline-citation"],
          states: [],
        },
        "source-hostname": {
          family: "inline-citation",
          registryItems: ["inline-citation"],
          states: [],
        },
        "source-quote": {
          family: "inline-citation",
          registryItems: ["inline-citation"],
          states: [],
        },
        "source-title": {
          family: "inline-citation",
          registryItems: ["inline-citation"],
          states: [],
        },
        trigger: {
          family: "inline-citation",
          registryItems: ["inline-citation"],
          states: [],
        },
      },
      registryItems: ["inline-citation"],
    },
    input: {
      parts: {
        root: {
          family: "field",
          registryItems: ["input"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["lg", "md", "sm", "xs"],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["input"],
    },
    "input-group": {
      parts: {
        root: {
          family: "field",
          registryItems: ["input-group"],
          states: [
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["input-group"],
            },
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["lg", "md", "sm", "xs"],
            },
          ],
        },
        addon: {
          family: "field",
          registryItems: ["input-group"],
          states: [
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["input-group"],
            },
          ],
        },
        input: {
          family: "field",
          registryItems: ["autocomplete", "combobox", "input"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["input-group"],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-list-empty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
            {
              attribute: "data-pressed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-required",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["autocomplete", "combobox", "input", "input-group"],
    },
    "input-otp": {
      parts: {
        root: {
          family: "field",
          registryItems: ["input-otp"],
          states: [
            {
              attribute: "data-complete",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["input-otp"],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-required",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        separator: {
          family: "field",
          registryItems: ["input-otp"],
          states: [
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["input-otp"],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
          ],
        },
        slot: {
          family: "field",
          registryItems: ["input-otp"],
          states: [
            {
              attribute: "data-complete",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["input-otp"],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-required",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["input-otp"],
    },
    item: {
      parts: {
        root: {
          family: "item",
          registryItems: ["item"],
          states: [
            {
              attribute: "aria-selected",
              source: "external",
              valueKind: "enum",
              values: ["false", "true"],
            },
            {
              attribute: "data-dragging",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-drop-target",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["default", "muted", "outline"],
            },
          ],
        },
        actions: {
          family: "item",
          registryItems: ["item"],
          states: [
            {
              attribute: "data-show-on-hover",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        content: {
          family: "item",
          registryItems: ["item"],
          states: [],
        },
        description: {
          family: "item",
          registryItems: ["item"],
          states: [],
        },
        footer: {
          family: "item",
          registryItems: ["item"],
          states: [],
        },
        group: {
          family: "item",
          registryItems: ["item"],
          states: [],
        },
        header: {
          family: "item",
          registryItems: ["item"],
          states: [],
        },
        media: {
          family: "item",
          registryItems: ["item"],
          states: [],
        },
        separator: {
          registryItems: ["item"],
          states: [],
        },
        title: {
          family: "item",
          registryItems: ["item"],
          states: [],
        },
      },
      registryItems: ["item"],
    },
    kbd: {
      parts: {
        root: {
          family: "kbd",
          registryItems: ["kbd"],
          states: [
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["default", "ghost"],
            },
          ],
        },
        group: {
          family: "kbd",
          registryItems: ["kbd"],
          states: [],
        },
      },
      registryItems: ["kbd"],
    },
    label: {
      parts: {
        root: {
          family: "label",
          registryItems: ["label"],
          states: [],
        },
      },
      registryItems: ["label"],
    },
    "level-meter": {
      parts: {
        root: {
          family: "range",
          registryItems: ["level-meter"],
          states: [
            {
              attribute: "data-muted",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "control-ui",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-range-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["level-meter"],
            },
          ],
        },
        bar: {
          family: "range",
          registryItems: ["level-meter"],
          states: [
            {
              attribute: "data-range-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["level-meter"],
            },
          ],
        },
        peak: {
          family: "range",
          registryItems: ["level-meter"],
          states: [
            {
              attribute: "data-range-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["level-meter"],
            },
          ],
        },
        scale: {
          family: "range",
          registryItems: ["level-meter"],
          states: [
            {
              attribute: "data-range-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["level-meter"],
            },
          ],
        },
        tick: {
          family: "range",
          registryItems: ["level-meter"],
          states: [
            {
              attribute: "data-range-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["level-meter"],
            },
          ],
        },
        track: {
          family: "range",
          registryItems: ["level-meter"],
          states: [
            {
              attribute: "data-range-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["level-meter"],
            },
          ],
        },
      },
      registryItems: ["level-meter"],
    },
    "live-status": {
      parts: {
        root: {
          registryItems: ["live-status"],
          states: [],
        },
      },
      registryItems: ["live-status"],
    },
    markdown: {
      parts: {
        root: {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        "blocked-link": {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        blockquote: {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        emphasis: {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        flow: {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        h1: {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        h2: {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        h3: {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        h4: {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        h5: {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        h6: {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        image: {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        "inline-code": {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        link: {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        "list-item": {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        "ordered-list": {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        paragraph: {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        separator: {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        strong: {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        subscript: {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        superscript: {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        table: {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        "table-body": {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        "table-cell": {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        "table-head": {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        "table-header": {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        "table-row": {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        "table-scroll": {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
        "unordered-list": {
          family: "markdown",
          registryItems: ["markdown"],
          states: [],
        },
      },
      registryItems: ["markdown"],
    },
    "markdown-block": {
      parts: {
        root: {
          family: "markdown-block",
          registryItems: ["markdown-block"],
          states: [],
        },
        content: {
          family: "markdown-block",
          registryItems: ["markdown-block"],
          states: [],
        },
        header: {
          family: "markdown-block",
          registryItems: ["markdown-block"],
          states: [],
        },
        title: {
          family: "markdown-block",
          registryItems: ["markdown-block"],
          states: [],
        },
        "title-icon": {
          family: "markdown-block",
          registryItems: ["markdown-block"],
          states: [],
        },
      },
      registryItems: ["markdown-block"],
    },
    "markdown-editor": {
      parts: {
        root: {
          family: "markdown-editor",
          registryItems: ["markdown-editor-parts"],
          states: [
            {
              attribute: "data-disabled",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "bubble-menu": {
          family: "markdown-editor",
          registryItems: ["markdown-editor-parts"],
          states: [],
        },
        content: {
          family: "markdown-editor",
          registryItems: ["markdown-editor", "markdown-editor-live"],
          states: [],
        },
        source: {
          family: "markdown-editor",
          registryItems: ["markdown-editor-parts"],
          states: [
            {
              attribute: "data-stand-in",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "suggestion-description": {
          family: "markdown-editor",
          registryItems: ["markdown-editor-parts"],
          states: [],
        },
        "table-controls": {
          family: "markdown-editor",
          registryItems: ["markdown-editor-parts"],
          states: [],
        },
        "table-drop-line": {
          family: "markdown-editor",
          registryItems: ["markdown-editor-parts"],
          states: [
            {
              attribute: "data-axis",
              source: "control-ui",
              valueKind: "enum",
              values: ["column", "row"],
            },
          ],
        },
        "task-checkbox": {
          family: "markdown-editor",
          registryItems: ["markdown-editor"],
          states: [],
        },
        "task-content": {
          family: "markdown-editor",
          registryItems: ["markdown-editor"],
          states: [],
        },
        "task-item": {
          family: "markdown-editor",
          registryItems: ["markdown-editor"],
          states: [],
        },
        toolbar: {
          family: "markdown-editor",
          registryItems: ["markdown-editor-parts"],
          states: [],
        },
        uploads: {
          family: "markdown-editor",
          registryItems: ["markdown-editor-parts"],
          states: [],
        },
      },
      registryItems: ["markdown-editor", "markdown-editor-live", "markdown-editor-parts"],
    },
    menubar: {
      parts: {
        root: {
          family: "popup",
          registryItems: ["menubar"],
          states: [
            {
              attribute: "data-has-submenu-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-modal",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["menubar"],
            },
          ],
        },
        "checkbox-item": {
          family: "popup",
          registryItems: ["menubar"],
          states: [
            {
              attribute: "data-checked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-highlighted",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["menubar"],
            },
            {
              attribute: "data-unchecked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        content: {
          family: "popup",
          registryItems: ["menubar"],
          states: [
            {
              attribute: "data-align",
              source: "external",
              valueKind: "enum",
              values: ["center", "end", "start"],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-instant",
              source: "external",
              valueKind: "enum",
              values: ["click", "dismiss", "group", "trigger-change"],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["menubar"],
            },
            {
              attribute: "data-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        group: {
          family: "popup",
          registryItems: ["menubar"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["menubar"],
            },
          ],
        },
        item: {
          family: "popup",
          registryItems: ["menubar"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-highlighted",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-inset",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["menubar"],
            },
            {
              attribute: "data-tone",
              source: "control-ui",
              valueKind: "enum",
              values: ["danger", "neutral"],
            },
          ],
        },
        "item-indicator": {
          family: "popup",
          registryItems: ["menubar"],
          states: [
            {
              attribute: "data-checked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["menubar"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-unchecked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        label: {
          family: "popup",
          registryItems: ["menubar"],
          states: [
            {
              attribute: "data-inset",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["menubar"],
            },
          ],
        },
        "radio-group": {
          family: "popup",
          registryItems: ["menubar"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["menubar"],
            },
          ],
        },
        "radio-item": {
          family: "popup",
          registryItems: ["menubar"],
          states: [
            {
              attribute: "data-checked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-highlighted",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["menubar"],
            },
            {
              attribute: "data-unchecked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        separator: {
          family: "popup",
          registryItems: ["menubar"],
          states: [
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["menubar"],
            },
          ],
        },
        shortcut: {
          family: "popup",
          registryItems: ["menubar"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["menubar"],
            },
          ],
        },
        "sub-content": {
          family: "popup",
          registryItems: ["menubar"],
          states: [
            {
              attribute: "data-align",
              source: "external",
              valueKind: "enum",
              values: ["center", "end", "start"],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-instant",
              source: "external",
              valueKind: "enum",
              values: ["click", "dismiss", "group", "trigger-change"],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["menubar"],
            },
            {
              attribute: "data-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "sub-trigger": {
          family: "popup",
          registryItems: ["menubar"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-highlighted",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-inset",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["menubar"],
            },
            {
              attribute: "data-popup-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "sub-trigger-indicator": {
          family: "popup",
          registryItems: ["menubar"],
          states: [
            {
              attribute: "data-icon-dir",
              source: "control-ui",
              valueKind: "enum",
              values: ["inline"],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["menubar"],
            },
          ],
        },
        trigger: {
          family: "button",
          registryItems: ["menubar"],
          states: [
            {
              attribute: "data-cursor",
              source: "control-ui",
              valueKind: "enum",
              values: ["default"],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-pressed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-shape",
              source: "control-ui",
              valueKind: "enum",
              values: ["default"],
            },
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["sm"],
            },
            {
              attribute: "data-tone",
              source: "control-ui",
              valueKind: "enum",
              values: ["neutral"],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["ghost"],
            },
          ],
        },
      },
      registryItems: ["menubar"],
    },
    meter: {
      parts: {
        root: {
          family: "range",
          registryItems: ["meter"],
          states: [
            {
              attribute: "data-range-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["meter"],
            },
          ],
        },
        indicator: {
          family: "range",
          registryItems: ["meter"],
          states: [
            {
              attribute: "data-range-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["meter"],
            },
          ],
        },
        label: {
          family: "range",
          registryItems: ["meter"],
          states: [
            {
              attribute: "data-range-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["meter"],
            },
          ],
        },
        track: {
          family: "range",
          registryItems: ["meter"],
          states: [
            {
              attribute: "data-range-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["meter"],
            },
          ],
        },
        value: {
          family: "range",
          registryItems: ["meter"],
          states: [
            {
              attribute: "data-range-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["meter"],
            },
          ],
        },
      },
      registryItems: ["meter"],
    },
    "model-switcher": {
      parts: {
        check: {
          family: "model-switcher",
          registryItems: ["model-switcher"],
          states: [],
        },
        chevron: {
          family: "model-switcher",
          registryItems: ["model-switcher"],
          states: [],
        },
        hint: {
          family: "model-switcher",
          registryItems: ["model-switcher"],
          states: [],
        },
        level: {
          family: "model-switcher",
          registryItems: ["model-switcher"],
          states: [],
        },
        logo: {
          family: "model-switcher",
          registryItems: ["model-switcher"],
          states: [],
        },
        panel: {
          family: "model-switcher",
          registryItems: ["model-switcher"],
          states: [],
        },
        settings: {
          family: "model-switcher",
          registryItems: ["model-switcher"],
          states: [],
        },
        value: {
          family: "model-switcher",
          registryItems: ["model-switcher"],
          states: [],
        },
      },
      registryItems: ["model-switcher"],
    },
    "morphing-panel": {
      parts: {
        root: {
          family: "morphing-panel",
          registryItems: ["morphing-panel"],
          states: [
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["closed", "open"],
            },
          ],
        },
        body: {
          family: "morphing-panel",
          registryItems: ["morphing-panel"],
          states: [
            {
              attribute: "data-padding",
              source: "control-ui",
              valueKind: "enum",
              values: ["default", "none"],
            },
          ],
        },
        content: {
          family: "morphing-panel",
          registryItems: ["morphing-panel"],
          states: [
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["closed", "open"],
            },
          ],
        },
        footer: {
          family: "morphing-panel",
          registryItems: ["morphing-panel"],
          states: [],
        },
        header: {
          family: "morphing-panel",
          registryItems: ["morphing-panel"],
          states: [],
        },
        positioner: {
          family: "morphing-panel",
          registryItems: ["morphing-panel"],
          states: [
            {
              attribute: "data-anchor",
              source: "control-ui",
              valueKind: "enum",
              values: ["bottom-end", "bottom-start", "center", "top-end", "top-start"],
            },
          ],
        },
        trigger: {
          family: "morphing-panel",
          registryItems: ["morphing-panel"],
          states: [
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["closed", "open"],
            },
          ],
        },
      },
      registryItems: ["morphing-panel"],
    },
    "native-select": {
      parts: {
        root: {
          family: "field",
          registryItems: ["native-select"],
          states: [
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["native-select"],
            },
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["lg", "md", "sm", "xs"],
            },
          ],
        },
        icon: {
          family: "field",
          registryItems: ["native-select"],
          states: [
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["native-select"],
            },
          ],
        },
        wrapper: {
          family: "field",
          registryItems: ["native-select"],
          states: [
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["native-select"],
            },
          ],
        },
      },
      registryItems: ["native-select"],
    },
    "navigation-menu": {
      parts: {
        root: {
          family: "popup",
          registryItems: ["navigation-menu"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["navigation-menu"],
            },
          ],
        },
        content: {
          family: "popup",
          registryItems: ["navigation-menu"],
          states: [
            {
              attribute: "data-activation-direction",
              source: "external",
              valueKind: "enum",
              values: ["down", "left", "right", "up"],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["navigation-menu"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        icon: {
          family: "popup",
          registryItems: ["navigation-menu"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["navigation-menu"],
            },
            {
              attribute: "data-popup-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        item: {
          family: "popup",
          registryItems: ["navigation-menu"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["navigation-menu"],
            },
          ],
        },
        link: {
          family: "popup",
          registryItems: ["navigation-menu"],
          states: [
            {
              attribute: "data-active",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["navigation-menu"],
            },
          ],
        },
        list: {
          family: "popup",
          registryItems: ["navigation-menu"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["navigation-menu"],
            },
          ],
        },
        "list-link": {
          family: "button",
          registryItems: ["navigation-menu"],
          states: [
            {
              attribute: "data-active",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-shape",
              source: "control-ui",
              valueKind: "enum",
              values: ["default"],
            },
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["sm"],
            },
            {
              attribute: "data-tone",
              source: "control-ui",
              valueKind: "enum",
              values: ["neutral"],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["quiet"],
            },
          ],
        },
        popup: {
          family: "popup",
          registryItems: ["navigation-menu"],
          states: [
            {
              attribute: "data-align",
              source: "external",
              valueKind: "enum",
              values: ["center", "end", "start"],
            },
            {
              attribute: "data-anchor-hidden",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["navigation-menu"],
            },
            {
              attribute: "data-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        positioner: {
          family: "popup",
          registryItems: ["navigation-menu"],
          states: [
            {
              attribute: "data-align",
              source: "external",
              valueKind: "enum",
              values: ["center", "end", "start"],
            },
            {
              attribute: "data-anchor-hidden",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-instant",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["navigation-menu"],
            },
            {
              attribute: "data-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
          ],
        },
        trigger: {
          family: "button",
          registryItems: ["navigation-menu"],
          states: [
            {
              attribute: "data-cursor",
              source: "control-ui",
              valueKind: "enum",
              values: ["default"],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-pressed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-shape",
              source: "control-ui",
              valueKind: "enum",
              values: ["default"],
            },
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["sm"],
            },
            {
              attribute: "data-tone",
              source: "control-ui",
              valueKind: "enum",
              values: ["neutral"],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["quiet"],
            },
          ],
        },
        viewport: {
          family: "popup",
          registryItems: ["navigation-menu"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["navigation-menu"],
            },
          ],
        },
      },
      registryItems: ["navigation-menu"],
    },
    "number-field": {
      parts: {
        root: {
          family: "field",
          registryItems: ["number-field"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["number-field"],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-required",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-scrubbing",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        decrement: {
          family: "field",
          registryItems: ["number-field"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["number-field"],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-required",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-scrubbing",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "drag-icon": {
          family: "field",
          registryItems: ["number-field"],
          states: [
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["number-field"],
            },
          ],
        },
        group: {
          family: "field",
          registryItems: ["number-field"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["number-field"],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-required",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-scrubbing",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["lg", "md", "sm", "xs"],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        increment: {
          family: "field",
          registryItems: ["number-field"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["number-field"],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-required",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-scrubbing",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        input: {
          family: "field",
          registryItems: ["number-field"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["number-field"],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-required",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-scrubbing",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "scrub-area": {
          family: "field",
          registryItems: ["number-field"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["number-field"],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-required",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-scrubbing",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "scrub-cursor": {
          family: "field",
          registryItems: ["number-field"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["number-field"],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-required",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-scrubbing",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["number-field"],
    },
    "page-layout": {
      parts: {
        root: {
          family: "page-layout",
          registryItems: ["page-layout"],
          states: [
            {
              attribute: "data-scroll",
              source: "control-ui",
              valueKind: "enum",
              values: ["inset", "none", "page"],
            },
            {
              attribute: "data-width",
              source: "control-ui",
              valueKind: "enum",
              values: ["content", "full", "prose", "wide"],
            },
          ],
        },
        actions: {
          family: "page-layout",
          registryItems: ["page-layout"],
          states: [],
        },
        aside: {
          family: "page-layout",
          registryItems: ["page-layout"],
          states: [],
        },
        body: {
          family: "page-layout",
          registryItems: ["page-layout"],
          states: [
            {
              attribute: "data-aside",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-aside-width",
              source: "control-ui",
              valueKind: "enum",
              values: ["narrow", "wide"],
            },
          ],
        },
        content: {
          family: "page-layout",
          registryItems: ["page-layout"],
          states: [],
        },
        description: {
          family: "page-layout",
          registryItems: ["page-layout"],
          states: [],
        },
        header: {
          family: "page-layout",
          registryItems: ["page-layout"],
          states: [
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["floating", "flow", "sticky"],
            },
          ],
        },
        title: {
          family: "page-layout",
          registryItems: ["page-layout"],
          states: [],
        },
      },
      registryItems: ["page-layout"],
    },
    pagination: {
      parts: {
        root: {
          family: "pagination",
          registryItems: ["pagination"],
          states: [],
        },
        content: {
          family: "pagination",
          registryItems: ["pagination"],
          states: [],
        },
        ellipsis: {
          family: "pagination",
          registryItems: ["pagination"],
          states: [],
        },
        item: {
          family: "pagination",
          registryItems: ["pagination"],
          states: [],
        },
        label: {
          family: "pagination",
          registryItems: ["pagination"],
          states: [],
        },
        link: {
          family: "pagination",
          registryItems: ["pagination"],
          states: [
            {
              attribute: "data-active",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["pagination"],
    },
    "phone-input": {
      parts: {
        root: {
          family: "phone-input",
          registryItems: ["phone-input"],
          states: [],
        },
        check: {
          family: "phone-input",
          registryItems: ["phone-input"],
          states: [
            {
              attribute: "data-visible",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        chevron: {
          family: "phone-input",
          registryItems: ["phone-input"],
          states: [
            {
              attribute: "data-open",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "country-code": {
          family: "phone-input",
          registryItems: ["phone-input"],
          states: [],
        },
        "country-trigger": {
          family: "phone-input",
          registryItems: ["phone-input"],
          states: [],
        },
        flag: {
          family: "phone-input",
          registryItems: ["phone-input"],
          states: [],
        },
        metadata: {
          family: "phone-input",
          registryItems: ["phone-input"],
          states: [],
        },
      },
      registryItems: ["phone-input"],
    },
    popover: {
      parts: {
        anchor: {
          registryItems: ["popover"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["popover"],
            },
          ],
        },
        close: {
          registryItems: ["popover"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["popover"],
            },
          ],
        },
        content: {
          family: "popup",
          registryItems: ["popover"],
          states: [
            {
              attribute: "data-align",
              source: "external",
              valueKind: "enum",
              values: ["center", "end", "start"],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-instant",
              source: "external",
              valueKind: "enum",
              values: ["click", "dismiss", "focus", "trigger-change"],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-padding",
              source: "control-ui",
              valueKind: "enum",
              values: ["default", "none", "sm"],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["popover"],
            },
            {
              attribute: "data-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        description: {
          family: "popup",
          registryItems: ["popover"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["popover"],
            },
          ],
        },
        header: {
          family: "popup",
          registryItems: ["popover"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["popover"],
            },
          ],
        },
        title: {
          family: "popup",
          registryItems: ["popover"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["popover"],
            },
          ],
        },
        trigger: {
          registryItems: ["popover"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["popover"],
            },
            {
              attribute: "data-popup-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-pressed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        viewport: {
          family: "popup",
          registryItems: ["popover"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["popover"],
            },
          ],
        },
        "viewport-content": {
          family: "popup",
          registryItems: ["popover"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["popover"],
            },
          ],
        },
      },
      registryItems: ["popover"],
    },
    progress: {
      parts: {
        root: {
          family: "range",
          registryItems: ["progress"],
          states: [
            {
              attribute: "data-complete",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-indeterminate",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-progressing",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-range-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["progress"],
            },
          ],
        },
        indicator: {
          family: "range",
          registryItems: ["progress"],
          states: [
            {
              attribute: "data-complete",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-indeterminate",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-progressing",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-range-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["progress"],
            },
          ],
        },
        label: {
          family: "range",
          registryItems: ["progress"],
          states: [
            {
              attribute: "data-complete",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-indeterminate",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-progressing",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-range-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["progress"],
            },
          ],
        },
        track: {
          family: "range",
          registryItems: ["progress"],
          states: [
            {
              attribute: "data-complete",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-indeterminate",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-progressing",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-range-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["progress"],
            },
          ],
        },
        value: {
          family: "range",
          registryItems: ["progress"],
          states: [
            {
              attribute: "data-complete",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-indeterminate",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-progressing",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-range-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["progress"],
            },
          ],
        },
      },
      registryItems: ["progress"],
    },
    "progressive-blur": {
      parts: {
        root: {
          family: "progressive-blur",
          registryItems: ["progressive-blur"],
          states: [
            {
              attribute: "data-side",
              source: "control-ui",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "top"],
            },
            {
              attribute: "data-visible",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        layer: {
          family: "progressive-blur",
          registryItems: ["progressive-blur"],
          states: [],
        },
      },
      registryItems: ["progressive-blur"],
    },
    "provider-logo": {
      parts: {
        root: {
          registryItems: ["provider-logo"],
          states: [],
        },
      },
      registryItems: ["provider-logo"],
    },
    "radio-group": {
      parts: {
        root: {
          family: "choice",
          registryItems: ["radio-group"],
          states: [
            {
              attribute: "data-choice-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["radio-group"],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "control-ui",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-track",
              source: "control-ui",
              valueKind: "enum",
              values: ["hover", "none"],
            },
          ],
        },
        indicator: {
          family: "choice",
          registryItems: ["radio-group"],
          states: [
            {
              attribute: "data-checked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-choice-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["radio-group"],
            },
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-required",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-unchecked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        item: {
          family: "choice",
          registryItems: ["radio-group"],
          states: [
            {
              attribute: "data-checked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-choice-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["radio-group"],
            },
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-required",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-unchecked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        label: {
          family: "choice",
          registryItems: ["radio-group"],
          states: [
            {
              attribute: "data-choice-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["radio-group"],
            },
            {
              attribute: "data-track-item",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["radio-group"],
    },
    resizable: {
      parts: {
        floating: {
          family: "resizable",
          registryItems: ["resizable"],
          states: [
            {
              attribute: "data-side",
              source: "control-ui",
              valueKind: "enum",
              values: ["left", "right"],
            },
          ],
        },
        handle: {
          family: "resizable",
          registryItems: ["resizable"],
          states: [
            {
              attribute: "data-axis",
              source: "control-ui",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-cursor",
              source: "control-ui",
              valueKind: "enum",
              values: ["none"],
            },
            {
              attribute: "data-separator",
              source: "control-ui",
              valueKind: "enum",
              values: ["active", "disabled", "focus", "hover"],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["hover", "solid"],
            },
          ],
        },
        "handle-grip": {
          family: "resizable",
          registryItems: ["resizable"],
          states: [
            {
              attribute: "data-axis",
              source: "control-ui",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["hover", "solid"],
            },
          ],
        },
        panel: {
          family: "resizable",
          registryItems: ["resizable"],
          states: [],
        },
        "panel-group": {
          family: "resizable",
          registryItems: ["resizable"],
          states: [
            {
              attribute: "data-layout",
              source: "control-ui",
              valueKind: "enum",
              values: ["contents", "resizable", "static"],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["framed", "nested"],
            },
          ],
        },
        surface: {
          family: "popup",
          registryItems: ["resizable"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["resizable"],
            },
            {
              attribute: "data-popup-static",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["resizable"],
    },
    "resize-handle": {
      parts: {
        root: {
          family: "resize-handle",
          registryItems: ["resize-handle"],
          states: [
            {
              attribute: "data-direction",
              source: "control-ui",
              valueKind: "enum",
              values: ["e", "n", "ne", "nw", "s", "se", "sw", "w"],
            },
          ],
        },
      },
      registryItems: ["resize-handle"],
    },
    reveal: {
      parts: {
        content: {
          family: "reveal",
          registryItems: ["reveal"],
          states: [],
        },
        scope: {
          family: "reveal",
          registryItems: ["reveal"],
          states: [],
        },
      },
      registryItems: ["reveal"],
    },
    "rich-tooltip": {
      parts: {
        arrow: {
          family: "popup",
          registryItems: ["rich-tooltip"],
          states: [
            {
              attribute: "data-align",
              source: "external",
              valueKind: "enum",
              values: ["center", "end", "start"],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["rich-tooltip"],
            },
            {
              attribute: "data-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
            {
              attribute: "data-tone",
              source: "control-ui",
              valueKind: "enum",
              values: ["accent", "surface"],
            },
            {
              attribute: "data-uncentered",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        close: {
          family: "popup",
          registryItems: ["rich-tooltip"],
          states: [
            {
              attribute: "data-icon-only",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["rich-tooltip"],
            },
          ],
        },
        content: {
          family: "popup",
          registryItems: ["rich-tooltip"],
          states: [
            {
              attribute: "data-align",
              source: "external",
              valueKind: "enum",
              values: ["center", "end", "start"],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-instant",
              source: "external",
              valueKind: "enum",
              values: ["click", "dismiss", "focus", "trigger-change"],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["rich-tooltip"],
            },
            {
              attribute: "data-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-tone",
              source: "control-ui",
              valueKind: "enum",
              values: ["accent", "surface"],
            },
          ],
        },
        description: {
          family: "popup",
          registryItems: ["rich-tooltip"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["rich-tooltip"],
            },
            {
              attribute: "data-tone",
              source: "control-ui",
              valueKind: "enum",
              values: ["accent", "surface"],
            },
          ],
        },
        dot: {
          family: "popup",
          registryItems: ["rich-tooltip"],
          states: [
            {
              attribute: "data-active",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["rich-tooltip"],
            },
          ],
        },
        footer: {
          family: "popup",
          registryItems: ["rich-tooltip"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["rich-tooltip"],
            },
          ],
        },
        header: {
          family: "popup",
          registryItems: ["rich-tooltip"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["rich-tooltip"],
            },
          ],
        },
        media: {
          family: "popup",
          registryItems: ["rich-tooltip"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["rich-tooltip"],
            },
          ],
        },
        next: {
          family: "popup",
          registryItems: ["rich-tooltip"],
          states: [
            {
              attribute: "data-icon-only",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["rich-tooltip"],
            },
          ],
        },
        positioner: {
          family: "popup",
          registryItems: ["rich-tooltip"],
          states: [
            {
              attribute: "data-align",
              source: "external",
              valueKind: "enum",
              values: ["center", "end", "start"],
            },
            {
              attribute: "data-anchor-hidden",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["rich-tooltip"],
            },
            {
              attribute: "data-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
          ],
        },
        previous: {
          family: "popup",
          registryItems: ["rich-tooltip"],
          states: [
            {
              attribute: "data-icon-only",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["rich-tooltip"],
            },
          ],
        },
        progress: {
          family: "popup",
          registryItems: ["rich-tooltip"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["rich-tooltip"],
            },
            {
              attribute: "data-tone",
              source: "control-ui",
              valueKind: "enum",
              values: ["accent", "surface"],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["count", "dots"],
            },
          ],
        },
        title: {
          family: "popup",
          registryItems: ["rich-tooltip"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["rich-tooltip"],
            },
          ],
        },
        trigger: {
          registryItems: ["rich-tooltip"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["rich-tooltip"],
            },
            {
              attribute: "data-popup-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-pressed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["rich-tooltip"],
    },
    "scroll-area": {
      parts: {
        root: {
          family: "scroll-area",
          registryItems: ["scroll-area"],
          states: [
            {
              attribute: "data-blur",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-has-overflow-x",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-has-overflow-y",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-lock-axis",
              source: "control-ui",
              valueKind: "enum",
              values: ["both", "x", "y"],
            },
            {
              attribute: "data-mask",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-overflow-x-end",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-overflow-x-start",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-overflow-y-end",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-overflow-y-start",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-scrollbar-gutter",
              source: "control-ui",
              valueKind: "enum",
              values: ["auto", "stable"],
            },
            {
              attribute: "data-scrolling",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        content: {
          family: "scroll-area",
          registryItems: ["scroll-area"],
          states: [
            {
              attribute: "data-has-overflow-x",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-has-overflow-y",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-overflow-x-end",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-overflow-x-start",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-overflow-y-end",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-overflow-y-start",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-scrolling",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        corner: {
          family: "scroll-area",
          registryItems: ["scroll-area"],
          states: [],
        },
        scrollbar: {
          family: "scroll-area",
          registryItems: ["scroll-area"],
          states: [
            {
              attribute: "data-buttons",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-has-overflow-x",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-has-overflow-y",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-hovering",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-overflow-x-end",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-overflow-x-start",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-overflow-y-end",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-overflow-y-start",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-scrolling",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-visibility",
              source: "control-ui",
              valueKind: "enum",
              values: ["always", "hover", "scroll"],
            },
          ],
        },
        "scrollbar-button": {
          family: "scroll-area",
          registryItems: ["scroll-area"],
          states: [
            {
              attribute: "data-edge",
              source: "control-ui",
              valueKind: "enum",
              values: ["end", "start"],
            },
            {
              attribute: "data-orientation",
              source: "control-ui",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
          ],
        },
        thumb: {
          family: "scroll-area",
          registryItems: ["scroll-area"],
          states: [
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-scrolling",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        viewport: {
          family: "scroll-area",
          registryItems: ["scroll-area"],
          states: [
            {
              attribute: "data-has-overflow-x",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-has-overflow-y",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-overflow-x-end",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-overflow-x-start",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-overflow-y-end",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-overflow-y-start",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-scroll-area-viewport",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-scrolling",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["scroll-area"],
    },
    select: {
      parts: {
        content: {
          family: "popup",
          registryItems: ["select"],
          states: [
            {
              attribute: "data-align",
              source: "external",
              valueKind: "enum",
              values: ["center", "end", "start"],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["select"],
            },
            {
              attribute: "data-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "none", "right", "top"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        group: {
          family: "popup",
          registryItems: ["select"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["select"],
            },
          ],
        },
        "group-label": {
          family: "popup",
          registryItems: ["select"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["select"],
            },
          ],
        },
        icon: {
          family: "popup",
          registryItems: ["select"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["select"],
            },
            {
              attribute: "data-popup-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        item: {
          family: "popup",
          registryItems: ["select"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-highlighted",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["select"],
            },
            {
              attribute: "data-selected",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "item-indicator": {
          family: "popup",
          registryItems: ["select"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["select"],
            },
          ],
        },
        "item-text": {
          family: "popup",
          registryItems: ["select"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["select"],
            },
          ],
        },
        separator: {
          family: "popup",
          registryItems: ["select"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["select"],
            },
          ],
        },
        trigger: {
          family: "field",
          registryItems: ["select"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["select"],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-placeholder",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
            {
              attribute: "data-pressed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-required",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["lg", "md", "sm", "xs"],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        value: {
          family: "field",
          registryItems: ["select"],
          states: [
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["select"],
            },
          ],
        },
        "value-text": {
          family: "popup",
          registryItems: ["select"],
          states: [
            {
              attribute: "data-placeholder",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["select"],
            },
          ],
        },
      },
      registryItems: ["select"],
    },
    separator: {
      parts: {
        root: {
          family: "separator",
          registryItems: ["separator"],
          states: [
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
          ],
        },
      },
      registryItems: ["separator"],
    },
    sheet: {
      parts: {
        backdrop: {
          family: "popup",
          registryItems: ["sheet"],
          states: [
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["sheet"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        body: {
          family: "popup",
          registryItems: ["sheet"],
          states: [
            {
              attribute: "data-padding",
              source: "control-ui",
              valueKind: "enum",
              values: ["default", "none"],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["sheet"],
            },
          ],
        },
        close: {
          registryItems: ["sheet"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["sheet"],
            },
          ],
        },
        content: {
          family: "popup",
          registryItems: ["sheet"],
          states: [
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-nested",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-nested-dialog-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["sheet"],
            },
            {
              attribute: "data-side",
              source: "control-ui",
              valueKind: "enum",
              values: ["left", "right"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        description: {
          family: "popup",
          registryItems: ["sheet"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["sheet"],
            },
          ],
        },
        footer: {
          family: "popup",
          registryItems: ["sheet"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["sheet"],
            },
          ],
        },
        header: {
          family: "popup",
          registryItems: ["sheet"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["sheet"],
            },
          ],
        },
        title: {
          family: "popup",
          registryItems: ["sheet"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["sheet"],
            },
          ],
        },
        trigger: {
          registryItems: ["sheet"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["sheet"],
            },
            {
              attribute: "data-popup-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["sheet"],
    },
    sidebar: {
      parts: {
        root: {
          family: "sidebar",
          registryItems: ["sidebar"],
          states: [
            {
              attribute: "data-collapsible",
              source: "control-ui",
              valueKind: "enum",
              values: ["icon", "none", "offcanvas"],
            },
            {
              attribute: "data-mobile",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-side",
              source: "control-ui",
              valueKind: "enum",
              values: ["left", "right"],
            },
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["collapsed", "expanded"],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["floating", "inset", "page", "sidebar"],
            },
          ],
        },
        container: {
          family: "sidebar",
          registryItems: ["sidebar"],
          states: [],
        },
        "content-stack": {
          family: "sidebar",
          registryItems: ["sidebar"],
          states: [],
        },
        footer: {
          family: "sidebar",
          registryItems: ["sidebar"],
          states: [],
        },
        gap: {
          family: "sidebar",
          registryItems: ["sidebar"],
          states: [],
        },
        group: {
          family: "sidebar",
          registryItems: ["sidebar"],
          states: [],
        },
        "group-content": {
          family: "sidebar",
          registryItems: ["sidebar"],
          states: [],
        },
        "group-label": {
          family: "sidebar",
          registryItems: ["sidebar"],
          states: [],
        },
        header: {
          family: "sidebar",
          registryItems: ["sidebar"],
          states: [
            {
              attribute: "data-divider",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "icon-rail": {
          family: "sidebar",
          registryItems: ["sidebar"],
          states: [
            {
              attribute: "data-collapsible",
              source: "control-ui",
              valueKind: "enum",
              values: ["icon"],
            },
            {
              attribute: "data-layer",
              source: "control-ui",
              valueKind: "enum",
              values: ["raised", "sidebar"],
            },
          ],
        },
        inner: {
          family: "sidebar",
          registryItems: ["sidebar"],
          states: [],
        },
        inset: {
          family: "sidebar",
          registryItems: ["sidebar"],
          states: [],
        },
        menu: {
          family: "sidebar",
          registryItems: ["sidebar"],
          states: [
            {
              attribute: "data-indicator",
              source: "control-ui",
              valueKind: "enum",
              values: ["hover", "none", "slide"],
            },
          ],
        },
        "menu-action": {
          family: "sidebar",
          registryItems: ["sidebar"],
          states: [
            {
              attribute: "data-show-on-hover",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "menu-badge": {
          family: "sidebar",
          registryItems: ["sidebar"],
          states: [],
        },
        "menu-button": {
          family: "sidebar",
          registryItems: ["sidebar"],
          states: [
            {
              attribute: "data-active",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-icon-tone",
              source: "control-ui",
              valueKind: "enum",
              values: ["danger", "default", "muted", "success", "warning"],
            },
            {
              attribute: "data-indicator",
              source: "control-ui",
              valueKind: "enum",
              values: ["hover", "none", "slide"],
            },
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["default", "lg", "sm"],
            },
            {
              attribute: "data-track-item",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["default", "outline"],
            },
          ],
        },
        "menu-item": {
          family: "sidebar",
          registryItems: ["sidebar"],
          states: [],
        },
        "menu-track": {
          family: "sidebar",
          registryItems: ["sidebar"],
          states: [
            {
              attribute: "data-indicator",
              source: "control-ui",
              valueKind: "enum",
              values: ["hover", "none", "slide"],
            },
            {
              attribute: "data-track",
              source: "control-ui",
              valueKind: "enum",
              values: ["hover", "none", "slide"],
            },
          ],
        },
        "mobile-nav": {
          family: "sidebar",
          registryItems: ["sidebar"],
          states: [
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["bar", "floating"],
            },
          ],
        },
        "mobile-nav-container": {
          family: "sidebar",
          registryItems: ["sidebar"],
          states: [
            {
              attribute: "data-layout",
              source: "control-ui",
              valueKind: "enum",
              values: ["contained", "viewport"],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["bar", "floating"],
            },
          ],
        },
        "mobile-trigger": {
          registryItems: ["sidebar"],
          states: [
            {
              attribute: "data-mobile-nav-item",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-sidebar-trigger",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        panel: {
          family: "sidebar",
          registryItems: ["sidebar"],
          states: [
            {
              attribute: "data-layer",
              source: "control-ui",
              valueKind: "enum",
              values: ["content", "raised", "sidebar"],
            },
          ],
        },
        rail: {
          family: "sidebar",
          registryItems: ["sidebar"],
          states: [
            {
              attribute: "data-resizable",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-resize-ready",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "resize-shield": {
          family: "sidebar",
          registryItems: ["sidebar"],
          states: [],
        },
        "skip-link": {
          family: "sidebar",
          registryItems: ["sidebar"],
          states: [],
        },
        trigger: {
          registryItems: ["sidebar"],
          states: [
            {
              attribute: "data-sidebar-trigger",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        wrapper: {
          family: "sidebar",
          registryItems: ["sidebar"],
          states: [
            {
              attribute: "data-layout",
              source: "control-ui",
              valueKind: "enum",
              values: ["contained", "viewport"],
            },
          ],
        },
      },
      registryItems: ["sidebar"],
    },
    "sidebar-layout": {
      parts: {
        content: {
          family: "sidebar-layout",
          registryItems: ["sidebar-layout-block"],
          states: [],
        },
      },
      registryItems: ["sidebar-layout-block"],
    },
    skeleton: {
      parts: {
        root: {
          family: "skeleton",
          registryItems: ["skeleton"],
          states: [
            {
              attribute: "data-shape",
              source: "control-ui",
              valueKind: "enum",
              values: ["circle", "default", "panel"],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["none", "pulse", "shimmer"],
            },
          ],
        },
      },
      registryItems: ["skeleton"],
    },
    slider: {
      parts: {
        root: {
          family: "range",
          registryItems: ["slider"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-dragging",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-labeled",
              source: "control-ui",
              valueKind: "enum",
              values: ["true"],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-range-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["slider"],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["default", "plain"],
            },
          ],
        },
        control: {
          family: "range",
          registryItems: ["slider"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-dragging",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-labeled",
              source: "control-ui",
              valueKind: "enum",
              values: ["true"],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-range-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["slider"],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        indicator: {
          family: "range",
          registryItems: ["slider"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-dragging",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-range-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["slider"],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["default", "plain"],
            },
          ],
        },
        label: {
          family: "range",
          registryItems: ["slider"],
          states: [
            {
              attribute: "data-range-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["slider"],
            },
          ],
        },
        "label-overlay": {
          family: "range",
          registryItems: ["slider"],
          states: [
            {
              attribute: "data-range-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["slider"],
            },
          ],
        },
        thumb: {
          family: "range",
          registryItems: ["slider"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-dragging",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focus-ring",
              source: "control-ui",
              valueKind: "enum",
              values: ["within"],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-index",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-range-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["slider"],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["default", "plain"],
            },
          ],
        },
        tick: {
          family: "range",
          registryItems: ["slider"],
          states: [
            {
              attribute: "data-range-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["slider"],
            },
          ],
        },
        track: {
          family: "range",
          registryItems: ["slider"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-dragging",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-labeled",
              source: "control-ui",
              valueKind: "enum",
              values: ["true"],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-range-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["slider"],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["default", "plain"],
            },
          ],
        },
        value: {
          family: "range",
          registryItems: ["slider"],
          states: [
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-dragging",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-range-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["slider"],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["slider"],
    },
    "source-badge": {
      parts: {
        root: {
          family: "badge",
          registryItems: ["source-badge"],
          states: [
            {
              attribute: "data-source-badge",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-source-badge-favicon",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        label: {
          registryItems: ["source-badge"],
          states: [],
        },
      },
      registryItems: ["source-badge"],
    },
    spinner: {
      parts: {
        root: {
          family: "spinner",
          registryItems: ["spinner"],
          states: [
            {
              attribute: "data-motion-essential",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["lg", "md", "sm", "xs"],
            },
          ],
        },
        indicator: {
          family: "spinner",
          registryItems: ["spinner"],
          states: [
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["lg", "md", "sm", "xs"],
            },
          ],
        },
      },
      registryItems: ["spinner"],
    },
    stepper: {
      parts: {
        root: {
          family: "stepper",
          registryItems: ["stepper"],
          states: [
            {
              attribute: "data-content-mode",
              source: "control-ui",
              valueKind: "enum",
              values: ["all", "current"],
            },
            {
              attribute: "data-orientation",
              source: "control-ui",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-responsive",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        content: {
          family: "stepper",
          registryItems: ["stepper"],
          states: [
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["active", "inactive"],
            },
          ],
        },
        description: {
          family: "stepper",
          registryItems: ["stepper"],
          states: [
            {
              attribute: "data-orientation",
              source: "control-ui",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-responsive",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        indicator: {
          family: "stepper",
          registryItems: ["stepper"],
          states: [
            {
              attribute: "data-invalid",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["complete", "current", "neutral", "upcoming"],
            },
          ],
        },
        item: {
          family: "stepper",
          registryItems: ["stepper"],
          states: [
            {
              attribute: "data-disabled",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "control-ui",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-responsive",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["complete", "current", "neutral", "upcoming"],
            },
            {
              attribute: "data-step",
              source: "control-ui",
              valueKind: "open",
              values: [],
            },
          ],
        },
        list: {
          family: "stepper",
          registryItems: ["stepper"],
          states: [
            {
              attribute: "data-orientation",
              source: "control-ui",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
          ],
        },
        separator: {
          family: "stepper",
          registryItems: ["stepper"],
          states: [
            {
              attribute: "data-invalid",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "control-ui",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-responsive",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["complete", "current", "neutral", "upcoming"],
            },
          ],
        },
        title: {
          family: "stepper",
          registryItems: ["stepper"],
          states: [
            {
              attribute: "data-orientation",
              source: "control-ui",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-responsive",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        trigger: {
          family: "stepper",
          registryItems: ["stepper"],
          states: [
            {
              attribute: "data-invalid",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["complete", "current", "neutral", "upcoming"],
            },
          ],
        },
      },
      registryItems: ["stepper"],
    },
    swap: {
      parts: {
        root: {
          family: "swap",
          registryItems: ["swap"],
          states: [
            {
              attribute: "data-swapped",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        item: {
          family: "swap",
          registryItems: ["swap"],
          states: [
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["active", "exiting", "inactive"],
            },
          ],
        },
        label: {
          family: "swap",
          registryItems: ["swap"],
          states: [],
        },
        text: {
          family: "swap",
          registryItems: ["swap"],
          states: [],
        },
      },
      registryItems: ["swap"],
    },
    switch: {
      parts: {
        root: {
          family: "switch",
          registryItems: ["switch"],
          states: [
            {
              attribute: "data-checked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-drag-checked",
              source: "control-ui",
              valueKind: "enum",
              values: ["false", "true"],
            },
            {
              attribute: "data-dragging",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-required",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-unchecked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        thumb: {
          family: "switch",
          registryItems: ["switch"],
          states: [
            {
              attribute: "data-checked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-dirty",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-filled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focused",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-invalid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-readonly",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-required",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-touched",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-unchecked",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-valid",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "thumb-icon": {
          family: "switch",
          registryItems: ["switch"],
          states: [
            {
              attribute: "data-switch-icon",
              source: "control-ui",
              valueKind: "enum",
              values: ["checked", "unchecked"],
            },
          ],
        },
      },
      registryItems: ["switch"],
    },
    table: {
      parts: {
        root: {
          family: "table",
          registryItems: ["table"],
          states: [
            {
              attribute: "data-sticky-header",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        body: {
          family: "table",
          registryItems: ["table"],
          states: [],
        },
        caption: {
          family: "table",
          registryItems: ["table"],
          states: [],
        },
        cell: {
          family: "table",
          registryItems: ["table"],
          states: [],
        },
        container: {
          family: "table",
          registryItems: ["table"],
          states: [],
        },
        footer: {
          family: "table",
          registryItems: ["table"],
          states: [],
        },
        head: {
          family: "table",
          registryItems: ["table"],
          states: [],
        },
        header: {
          family: "table",
          registryItems: ["table"],
          states: [],
        },
        row: {
          family: "table",
          registryItems: ["table"],
          states: [],
        },
        "row-link": {
          family: "table",
          registryItems: ["table"],
          states: [
            {
              attribute: "data-focus-ring",
              source: "control-ui",
              valueKind: "enum",
              values: ["none"],
            },
          ],
        },
      },
      registryItems: ["table"],
    },
    "table-of-contents": {
      parts: {
        root: {
          family: "table-of-contents",
          registryItems: ["table-of-contents"],
          states: [
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["progress", "range"],
            },
          ],
        },
        indicator: {
          family: "table-of-contents",
          registryItems: ["table-of-contents"],
          states: [
            {
              attribute: "data-visible",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        item: {
          family: "table-of-contents",
          registryItems: ["table-of-contents"],
          states: [
            {
              attribute: "data-active",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-depth",
              source: "control-ui",
              valueKind: "open",
              values: [],
            },
            {
              attribute: "data-level",
              source: "control-ui",
              valueKind: "open",
              values: [],
            },
          ],
        },
        label: {
          family: "table-of-contents",
          registryItems: ["table-of-contents"],
          states: [],
        },
        list: {
          family: "table-of-contents",
          registryItems: ["table-of-contents"],
          states: [
            {
              attribute: "data-nested",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        rail: {
          family: "table-of-contents",
          registryItems: ["table-of-contents"],
          states: [],
        },
        track: {
          family: "table-of-contents",
          registryItems: ["table-of-contents"],
          states: [],
        },
        trail: {
          family: "table-of-contents",
          registryItems: ["table-of-contents"],
          states: [
            {
              attribute: "data-visible",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["table-of-contents"],
    },
    tabs: {
      parts: {
        root: {
          family: "tabs",
          registryItems: ["tabs"],
          states: [
            {
              attribute: "data-activation-direction",
              source: "external",
              valueKind: "enum",
              values: ["down", "left", "none", "right", "up"],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-slide",
              source: "control-ui",
              valueKind: "enum",
              values: ["scope"],
            },
          ],
        },
        indicator: {
          family: "tabs",
          registryItems: ["tabs"],
          states: [
            {
              attribute: "data-activation-direction",
              source: "external",
              valueKind: "enum",
              values: ["down", "left", "none", "right", "up"],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
          ],
        },
        list: {
          family: "tabs",
          registryItems: ["tabs"],
          states: [
            {
              attribute: "data-activation-direction",
              source: "external",
              valueKind: "enum",
              values: ["down", "left", "none", "right", "up"],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-scrollable",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-single",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["lg", "md", "sm", "xs"],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["browser", "default"],
            },
          ],
        },
        panel: {
          family: "tabs",
          registryItems: ["tabs"],
          states: [
            {
              attribute: "data-activation-direction",
              source: "external",
              valueKind: "enum",
              values: ["down", "left", "none", "right", "up"],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-hidden",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-index",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-slide",
              source: "control-ui",
              valueKind: "enum",
              values: ["panel"],
            },
            {
              attribute: "data-slide-exiting",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        surface: {
          family: "tabs",
          registryItems: ["tabs"],
          states: [],
        },
        tab: {
          family: "tabs",
          registryItems: ["tabs"],
          states: [
            {
              attribute: "aria-selected",
              source: "external",
              valueKind: "enum",
              values: ["false", "true"],
            },
            {
              attribute: "data-activation-direction",
              source: "external",
              valueKind: "enum",
              values: ["down", "left", "none", "right", "up"],
            },
            {
              attribute: "data-active",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-closable",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
          ],
        },
        "tab-frame": {
          family: "tabs",
          registryItems: ["tabs"],
          states: [],
        },
      },
      registryItems: ["tabs"],
    },
    "task-list": {
      parts: {
        root: {
          family: "task-list",
          registryItems: ["task-list"],
          states: [],
        },
        chevron: {
          family: "task-list",
          registryItems: ["task-list"],
          states: [
            {
              attribute: "data-icon-dir",
              source: "control-ui",
              valueKind: "enum",
              values: ["inline"],
            },
          ],
        },
        item: {
          family: "task-list",
          registryItems: ["task-list"],
          states: [
            {
              attribute: "data-status",
              source: "control-ui",
              valueKind: "enum",
              values: ["active", "completed", "pending"],
            },
          ],
        },
        "item-indicator": {
          family: "task-list",
          registryItems: ["task-list"],
          states: [
            {
              attribute: "data-status",
              source: "control-ui",
              valueKind: "enum",
              values: ["active", "completed", "pending"],
            },
          ],
        },
        items: {
          family: "task-list",
          registryItems: ["task-list"],
          states: [],
        },
        label: {
          family: "task-list",
          registryItems: ["task-list"],
          states: [],
        },
        progress: {
          family: "task-list",
          registryItems: ["task-list"],
          states: [],
        },
        trigger: {
          family: "task-list",
          registryItems: ["task-list"],
          states: [],
        },
      },
      registryItems: ["task-list"],
    },
    textarea: {
      parts: {
        root: {
          family: "field",
          registryItems: ["textarea"],
          states: [
            {
              attribute: "data-field-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["textarea"],
            },
          ],
        },
      },
      registryItems: ["textarea"],
    },
    "theme-toggle": {
      parts: {
        root: {
          family: "theme-toggle",
          registryItems: ["theme-toggle-block"],
          states: [],
        },
        indicator: {
          family: "theme-toggle",
          registryItems: ["theme-toggle-block"],
          states: [],
        },
        option: {
          family: "theme-toggle",
          registryItems: ["theme-toggle-block"],
          states: [
            {
              attribute: "data-disabled",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-selected",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["theme-toggle-block"],
    },
    "thinking-level": {
      parts: {
        root: {
          family: "thinking-level",
          registryItems: ["thinking-level"],
          states: [],
        },
        brain: {
          family: "thinking-level",
          registryItems: ["thinking-level"],
          states: [],
        },
        header: {
          family: "thinking-level",
          registryItems: ["thinking-level"],
          states: [],
        },
        input: {
          family: "thinking-level",
          registryItems: ["thinking-level"],
          states: [],
        },
        label: {
          family: "thinking-level",
          registryItems: ["thinking-level"],
          states: [],
        },
        pill: {
          family: "thinking-level",
          registryItems: ["thinking-level"],
          states: [
            {
              attribute: "data-direction",
              source: "control-ui",
              valueKind: "enum",
              values: ["backward", "forward"],
            },
          ],
        },
        stop: {
          family: "thinking-level",
          registryItems: ["thinking-level"],
          states: [
            {
              attribute: "data-passed",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-picked",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "stop-label": {
          family: "thinking-level",
          registryItems: ["thinking-level"],
          states: [],
        },
        track: {
          family: "thinking-level",
          registryItems: ["thinking-level"],
          states: [],
        },
      },
      registryItems: ["thinking-level"],
    },
    "thread-rail": {
      parts: {
        root: {
          family: "thread-rail",
          registryItems: ["thread-rail"],
          states: [],
        },
        file: {
          family: "thread-rail",
          registryItems: ["thread-rail"],
          states: [],
        },
        "file-icon": {
          family: "thread-rail",
          registryItems: ["thread-rail"],
          states: [],
        },
        footer: {
          family: "thread-rail",
          registryItems: ["thread-rail"],
          states: [],
        },
        item: {
          family: "thread-rail",
          registryItems: ["thread-rail"],
          states: [
            {
              attribute: "data-active",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-from",
              source: "control-ui",
              valueKind: "enum",
              values: ["assistant", "participant", "system", "tool", "user"],
            },
            {
              attribute: "data-in-view",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-rail-current",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        line: {
          family: "thread-rail",
          registryItems: ["thread-rail"],
          states: [],
        },
        more: {
          family: "thread-rail",
          registryItems: ["thread-rail"],
          states: [],
        },
        popover: {
          family: "thread-rail",
          registryItems: ["thread-rail"],
          states: [],
        },
        "popover-layer": {
          family: "thread-rail",
          registryItems: ["thread-rail"],
          states: [
            {
              attribute: "data-active",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        summary: {
          family: "thread-rail",
          registryItems: ["thread-rail"],
          states: [],
        },
        title: {
          family: "thread-rail",
          registryItems: ["thread-rail"],
          states: [],
        },
      },
      registryItems: ["thread-rail"],
    },
    timeline: {
      parts: {
        root: {
          family: "timeline",
          registryItems: ["timeline"],
          states: [],
        },
        content: {
          family: "timeline",
          registryItems: ["timeline"],
          states: [],
        },
        description: {
          family: "timeline",
          registryItems: ["timeline"],
          states: [],
        },
        indicator: {
          family: "timeline",
          registryItems: ["timeline"],
          states: [],
        },
        item: {
          family: "timeline",
          registryItems: ["timeline"],
          states: [
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["error", "neutral", "pending", "running", "success", "waiting"],
            },
          ],
        },
        meta: {
          family: "timeline",
          registryItems: ["timeline"],
          states: [],
        },
        separator: {
          family: "timeline",
          registryItems: ["timeline"],
          states: [],
        },
        title: {
          family: "timeline",
          registryItems: ["timeline"],
          states: [],
        },
      },
      registryItems: ["timeline"],
    },
    toast: {
      parts: {
        root: {
          family: "popup",
          registryItems: ["toast"],
          states: [
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-expanded",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-limited",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["toast"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-swipe-direction",
              source: "external",
              valueKind: "enum",
              values: ["down", "left", "right", "up"],
            },
            {
              attribute: "data-swiping",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-type",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        content: {
          family: "popup",
          registryItems: ["toast"],
          states: [
            {
              attribute: "data-behind",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-expanded",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["toast"],
            },
          ],
        },
        description: {
          family: "popup",
          registryItems: ["toast"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["toast"],
            },
            {
              attribute: "data-type",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        indicator: {
          family: "popup",
          registryItems: ["toast"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["toast"],
            },
          ],
        },
        title: {
          family: "popup",
          registryItems: ["toast"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["toast"],
            },
            {
              attribute: "data-type",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        viewport: {
          family: "popup",
          registryItems: ["toast"],
          states: [
            {
              attribute: "data-align",
              source: "control-ui",
              valueKind: "open",
              values: [],
            },
            {
              attribute: "data-expanded",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["toast"],
            },
            {
              attribute: "data-side",
              source: "control-ui",
              valueKind: "open",
              values: [],
            },
          ],
        },
      },
      registryItems: ["toast"],
    },
    toggle: {
      parts: {
        root: {
          family: "button",
          registryItems: ["toggle"],
          states: [
            {
              attribute: "data-active",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-icon-only",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-layout",
              source: "control-ui",
              valueKind: "enum",
              values: ["inline", "tile"],
            },
            {
              attribute: "data-shape",
              source: "control-ui",
              valueKind: "enum",
              values: ["circle", "default"],
            },
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["lg", "md", "sm", "xs"],
            },
            {
              attribute: "data-tone",
              source: "control-ui",
              valueKind: "enum",
              values: ["danger", "neutral", "primary"],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["dashed", "ghost", "link", "quiet", "scrim", "solid", "surface"],
            },
          ],
        },
        check: {
          family: "button",
          registryItems: ["toggle"],
          states: [],
        },
        content: {
          family: "button",
          registryItems: ["toggle"],
          states: [],
        },
        group: {
          family: "button",
          registryItems: ["toggle"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-multiple",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "control-ui",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-track",
              source: "control-ui",
              valueKind: "enum",
              values: ["hover", "none", "slide"],
            },
          ],
        },
      },
      registryItems: ["toggle"],
    },
    "tool-approval": {
      parts: {
        root: {
          family: "tool-approval",
          registryItems: ["tool-approval"],
          states: [
            {
              attribute: "data-risk",
              source: "control-ui",
              valueKind: "enum",
              values: ["high", "low", "medium"],
            },
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["approved", "denied", "expired", "pending"],
            },
          ],
        },
        approve: {
          registryItems: ["tool-approval"],
          states: [],
        },
        body: {
          family: "tool-approval",
          registryItems: ["tool-approval"],
          states: [],
        },
        deny: {
          registryItems: ["tool-approval"],
          states: [],
        },
        description: {
          family: "tool-approval",
          registryItems: ["tool-approval"],
          states: [],
        },
        field: {
          family: "tool-approval",
          registryItems: ["tool-approval"],
          states: [],
        },
        "field-label": {
          family: "tool-approval",
          registryItems: ["tool-approval"],
          states: [],
        },
        "field-value": {
          family: "tool-approval",
          registryItems: ["tool-approval"],
          states: [],
        },
        footer: {
          family: "tool-approval",
          registryItems: ["tool-approval"],
          states: [],
        },
        header: {
          family: "tool-approval",
          registryItems: ["tool-approval"],
          states: [],
        },
        icon: {
          family: "tool-approval",
          registryItems: ["tool-approval"],
          states: [],
        },
        preview: {
          family: "tool-approval",
          registryItems: ["tool-approval"],
          states: [],
        },
        risk: {
          registryItems: ["tool-approval"],
          states: [],
        },
        status: {
          family: "tool-approval",
          registryItems: ["tool-approval"],
          states: [],
        },
        "status-icon": {
          family: "tool-approval",
          registryItems: ["tool-approval"],
          states: [],
        },
        title: {
          family: "tool-approval",
          registryItems: ["tool-approval"],
          states: [],
        },
      },
      registryItems: ["tool-approval"],
    },
    toolbar: {
      parts: {
        root: {
          family: "toolbar",
          registryItems: ["toolbar"],
          states: [
            {
              attribute: "data-chrome",
              source: "control-ui",
              valueKind: "enum",
              values: ["embedded", "standalone"],
            },
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["default", "floating", "inverse"],
            },
          ],
        },
        button: {
          family: "toolbar",
          registryItems: ["toolbar"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focusable",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-icon-only",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["sm"],
            },
          ],
        },
        group: {
          family: "toolbar",
          registryItems: ["toolbar"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
          ],
        },
        input: {
          family: "toolbar",
          registryItems: ["toolbar"],
          states: [
            {
              attribute: "data-disabled",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-focusable",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["sm"],
            },
          ],
        },
        link: {
          family: "toolbar",
          registryItems: ["toolbar"],
          states: [
            {
              attribute: "data-active",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
            {
              attribute: "data-size",
              source: "control-ui",
              valueKind: "enum",
              values: ["sm"],
            },
            {
              attribute: "data-variant",
              source: "control-ui",
              valueKind: "enum",
              values: ["default", "track"],
            },
          ],
        },
        separator: {
          family: "toolbar",
          registryItems: ["toolbar"],
          states: [
            {
              attribute: "data-orientation",
              source: "external",
              valueKind: "enum",
              values: ["horizontal", "vertical"],
            },
          ],
        },
        surface: {
          family: "popup",
          registryItems: ["toolbar"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["toolbar"],
            },
            {
              attribute: "data-popup-static",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
      },
      registryItems: ["toolbar"],
    },
    tooltip: {
      parts: {
        arrow: {
          family: "popup",
          registryItems: ["tooltip"],
          states: [
            {
              attribute: "data-align",
              source: "external",
              valueKind: "enum",
              values: ["center", "end", "start"],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-instant",
              source: "external",
              valueKind: "enum",
              values: ["delay", "dismiss", "focus"],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["tooltip"],
            },
            {
              attribute: "data-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
            {
              attribute: "data-uncentered",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        content: {
          family: "popup",
          registryItems: ["tooltip"],
          states: [
            {
              attribute: "data-align",
              source: "external",
              valueKind: "enum",
              values: ["center", "end", "start"],
            },
            {
              attribute: "data-arrow",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-instant",
              source: "external",
              valueKind: "enum",
              values: ["delay", "dismiss", "focus"],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["tooltip"],
            },
            {
              attribute: "data-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        positioner: {
          family: "popup",
          registryItems: ["tooltip"],
          states: [
            {
              attribute: "data-align",
              source: "external",
              valueKind: "enum",
              values: ["center", "end", "start"],
            },
            {
              attribute: "data-anchor-hidden",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["tooltip"],
            },
            {
              attribute: "data-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
          ],
        },
      },
      registryItems: ["tooltip"],
    },
    "track-highlight": {
      parts: {
        root: {
          family: "track-highlight",
          registryItems: ["track-highlight"],
          states: [
            {
              attribute: "data-positioning",
              source: "control-ui",
              valueKind: "enum",
              values: ["anchor"],
            },
          ],
        },
        hover: {
          family: "track-highlight",
          registryItems: ["track-highlight"],
          states: [],
        },
      },
      registryItems: ["track-highlight"],
    },
    "transcript-divider": {
      parts: {
        root: {
          family: "transcript-divider",
          registryItems: ["transcript-divider"],
          states: [
            {
              attribute: "data-tone",
              source: "control-ui",
              valueKind: "enum",
              values: ["danger", "neutral", "success", "warning"],
            },
          ],
        },
        label: {
          family: "transcript-divider",
          registryItems: ["transcript-divider"],
          states: [],
        },
      },
      registryItems: ["transcript-divider"],
    },
    tree: {
      parts: {
        root: {
          family: "tree",
          registryItems: ["tree"],
          states: [
            {
              attribute: "data-indicator",
              source: "control-ui",
              valueKind: "enum",
              values: ["none", "slide"],
            },
          ],
        },
        item: {
          family: "tree",
          registryItems: ["tree"],
          states: [
            {
              attribute: "data-disabled",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-label",
              source: "control-ui",
              valueKind: "open",
              values: [],
            },
            {
              attribute: "data-selected",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-value",
              source: "control-ui",
              valueKind: "open",
              values: [],
            },
          ],
        },
        "item-content": {
          family: "tree",
          registryItems: ["tree"],
          states: [
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["closed", "open"],
            },
          ],
        },
        "item-group": {
          family: "tree",
          registryItems: ["tree"],
          states: [],
        },
        "item-indicator": {
          family: "tree",
          registryItems: ["tree"],
          states: [
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["closed", "open"],
            },
          ],
        },
        "item-label": {
          family: "tree",
          registryItems: ["tree"],
          states: [],
        },
        "item-trigger": {
          family: "tree",
          registryItems: ["tree"],
          states: [
            {
              attribute: "data-selected",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-state",
              source: "control-ui",
              valueKind: "enum",
              values: ["closed", "open"],
            },
          ],
        },
        list: {
          family: "tree",
          registryItems: ["tree"],
          states: [],
        },
      },
      registryItems: ["tree"],
    },
    "trigger-menu": {
      parts: {
        root: {
          family: "popup",
          registryItems: ["trigger-menu"],
          states: [
            {
              attribute: "data-align",
              source: "external",
              valueKind: "enum",
              values: ["center", "end", "start"],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-ending-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-instant",
              source: "external",
              valueKind: "enum",
              values: ["click", "dismiss", "focus", "trigger-change"],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["trigger-menu"],
            },
            {
              attribute: "data-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
            {
              attribute: "data-starting-style",
              source: "external",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        empty: {
          family: "popup",
          registryItems: ["trigger-menu"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["trigger-menu"],
            },
          ],
        },
        group: {
          family: "popup",
          registryItems: ["trigger-menu"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["trigger-menu"],
            },
          ],
        },
        "group-label": {
          family: "popup",
          registryItems: ["trigger-menu"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["trigger-menu"],
            },
          ],
        },
        icon: {
          family: "popup",
          registryItems: ["trigger-menu"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["trigger-menu"],
            },
          ],
        },
        item: {
          family: "popup",
          registryItems: ["trigger-menu"],
          states: [
            {
              attribute: "data-disabled",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-highlighted",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["trigger-menu"],
            },
          ],
        },
        list: {
          family: "popup",
          registryItems: ["trigger-menu"],
          states: [
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["trigger-menu"],
            },
          ],
        },
        positioner: {
          family: "popup",
          registryItems: ["trigger-menu"],
          states: [
            {
              attribute: "data-align",
              source: "external",
              valueKind: "enum",
              values: ["center", "end", "start"],
            },
            {
              attribute: "data-anchor-hidden",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-closed",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-open",
              source: "external",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-popup-kind",
              source: "control-ui",
              valueKind: "enum",
              values: ["trigger-menu"],
            },
            {
              attribute: "data-side",
              source: "external",
              valueKind: "enum",
              values: ["bottom", "inline-end", "inline-start", "left", "right", "top"],
            },
          ],
        },
      },
      registryItems: ["trigger-menu"],
    },
    typography: {
      parts: {
        heading: {
          family: "typography",
          registryItems: ["typography"],
          states: [],
        },
        link: {
          family: "typography",
          registryItems: ["typography"],
          states: [],
        },
        text: {
          family: "typography",
          registryItems: ["typography"],
          states: [],
        },
      },
      registryItems: ["typography"],
    },
    "user-ask": {
      parts: {
        root: {
          family: "user-ask",
          registryItems: ["user-ask"],
          states: [],
        },
        dismiss: {
          registryItems: ["user-ask"],
          states: [
            {
              attribute: "data-user-ask-dismiss",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        footer: {
          family: "user-ask",
          registryItems: ["user-ask"],
          states: [],
        },
        "freeform-label": {
          family: "user-ask",
          registryItems: ["user-ask"],
          states: [],
        },
        header: {
          family: "user-ask",
          registryItems: ["user-ask"],
          states: [],
        },
        option: {
          family: "user-ask",
          registryItems: ["user-ask"],
          states: [
            {
              attribute: "data-freeform",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-multiple",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-recommended",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-selected",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "option-description": {
          family: "user-ask",
          registryItems: ["user-ask"],
          states: [],
        },
        "option-indicator": {
          family: "user-ask",
          registryItems: ["user-ask"],
          states: [
            {
              attribute: "data-multiple",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
            {
              attribute: "data-selected",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        "option-input": {
          family: "user-ask",
          registryItems: ["user-ask"],
          states: [],
        },
        "option-label": {
          family: "user-ask",
          registryItems: ["user-ask"],
          states: [],
        },
        pagination: {
          family: "user-ask",
          registryItems: ["user-ask"],
          states: [],
        },
        "pagination-count": {
          family: "user-ask",
          registryItems: ["user-ask"],
          states: [],
        },
        question: {
          family: "user-ask",
          registryItems: ["user-ask"],
          states: [
            {
              attribute: "data-active",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        recommended: {
          family: "user-ask",
          registryItems: ["user-ask"],
          states: [],
        },
        submit: {
          registryItems: ["user-ask"],
          states: [
            {
              attribute: "data-user-ask-submit",
              source: "control-ui",
              valueKind: "presence",
              values: [],
            },
          ],
        },
        title: {
          family: "user-ask",
          registryItems: ["user-ask"],
          states: [],
        },
      },
      registryItems: ["user-ask"],
    },
  },
  knobs: {
    accordion: [
      {
        name: "--cui-accordion-item-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-accordion-item-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-accordion-trigger-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-accordion-trigger-hover-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--foreground) l c h / 0.8)",
      },
      {
        name: "--cui-accordion-icon-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
    ],
    "action-bar": [
      {
        name: "--cui-action-bar-hidden-opacity",
        syntax: "<number>",
        initialValue: "1",
        defaultValue: "0",
      },
      {
        name: "--cui-action-bar-visible-opacity",
        syntax: "<number>",
        initialValue: "1",
        defaultValue: "1",
      },
    ],
    activity: [
      {
        name: "--cui-activity-row-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-activity-trigger-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-control)",
      },
      {
        name: "--cui-activity-trigger-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-activity-code-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--muted) l c h / 0.5)",
      },
      {
        name: "--cui-activity-code-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-control)",
      },
    ],
    alert: [
      {
        name: "--cui-alert-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-panel)",
      },
      {
        name: "--cui-alert-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card)",
      },
      {
        name: "--cui-alert-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-alert-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
      {
        name: "--cui-alert-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card-foreground)",
      },
      {
        name: "--cui-alert-description-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-alert-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-alert-padding",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3)",
      },
      {
        name: "--cui-alert-padding-inline",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 4)",
      },
      {
        name: "--cui-alert-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 0.5)",
      },
      {
        name: "--cui-alert-icon-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3)",
      },
      {
        name: "--cui-alert-icon-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 4)",
      },
      {
        name: "--cui-alert-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-body)",
      },
      {
        name: "--cui-alert-description-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--spacing)",
      },
      {
        name: "--cui-alert-title-font-weight",
        syntax: "<number> | normal | bold | bolder | lighter",
        initialValue: "400",
        defaultValue: "var(--font-weight-medium)",
      },
    ],
    "app-shell-corner": [
      {
        name: "--cui-app-shell-corner-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--control-h-md) + var(--spacing) * 3)",
      },
      {
        name: "--cui-app-shell-corner-inset",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "0px",
      },
      {
        name: "--cui-app-shell-corner-padding-inline",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 2)",
      },
      {
        name: "--cui-app-shell-corner-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 2)",
      },
      {
        name: "--cui-app-shell-corner-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--sidebar)",
      },
      {
        name: "--cui-app-shell-corner-background-image",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
      {
        name: "--cui-app-shell-corner-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--sidebar-foreground)",
      },
      {
        name: "--cui-app-shell-corner-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--sidebar-border)",
      },
      {
        name: "--cui-app-shell-corner-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "1px",
      },
      {
        name: "--cui-app-shell-corner-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "min(var(--radius-panel), calc(var(--cui-app-shell-corner-size) / 2))",
      },
      {
        name: "--cui-app-shell-corner-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "0 0 transparent",
      },
      {
        name: "--cui-app-shell-corner-backdrop-filter",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
    ],
    "app-shell-header": [
      {
        name: "--cui-app-shell-header-height",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 14)",
      },
      {
        name: "--cui-app-shell-header-padding-inline",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 4)",
      },
      {
        name: "--cui-app-shell-header-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--background)",
      },
      {
        name: "--cui-app-shell-header-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-app-shell-header-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "1px",
      },
    ],
    "audio-device-select": [
      {
        name: "--cui-audio-device-select-status-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
    ],
    "audio-recorder": [
      {
        name: "--cui-audio-recorder-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-audio-recorder-recording-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-audio-recorder-recorded-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-audio-recorder-recording-ring-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--destructive) l c h / 0.25)",
      },
      {
        name: "--cui-audio-recorder-error-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--destructive-text)",
      },
      {
        name: "--cui-audio-recorder-meta-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
    ],
    "audio-visualizer": [
      {
        name: "--cui-audio-visualizer-bar-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 1)",
      },
      {
        name: "--cui-audio-visualizer-bar-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "1px",
      },
      {
        name: "--cui-audio-visualizer-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-control)",
      },
      {
        name: "--cui-audio-visualizer-bar-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-control)",
      },
      {
        name: "--cui-audio-visualizer-bar-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--primary) l c h / 0.8)",
      },
      {
        name: "--cui-audio-visualizer-line-fill",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--primary) l c h / 0.18)",
      },
      {
        name: "--cui-audio-visualizer-line-stroke",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--primary) l c h / 0.8)",
      },
      {
        name: "--cui-audio-visualizer-baseline-stroke",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--border) l c h / calc(alpha * 0.55))",
      },
      {
        name: "--cui-audio-visualizer-animation-duration",
        syntax: "<time>",
        initialValue: "0s",
        defaultValue: "calc(var(--duration-slow) * 4)",
      },
    ],
    avatar: [
      {
        name: "--cui-avatar-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 9)",
      },
      {
        name: "--cui-avatar-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "9999px",
      },
      {
        name: "--cui-avatar-group-overlap-scale",
        syntax: "<number>",
        initialValue: "1",
        defaultValue: "1",
      },
      {
        name: "--cui-avatar-group-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--cui-avatar-group-ring-size) - var(--cui-avatar-size) * 0.2 * var(--cui-avatar-group-overlap-scale))",
      },
      {
        name: "--cui-avatar-group-ring-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "2px",
      },
      {
        name: "--cui-avatar-group-ring-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--background)",
      },
      {
        name: "--cui-avatar-fallback-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted)",
      },
      {
        name: "--cui-avatar-fallback-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-avatar-image-outline-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--image-outline)",
      },
      {
        name: "--cui-avatar-badge-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "max(0.5rem, 30%)",
      },
      {
        name: "--cui-avatar-badge-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "9999px",
      },
      {
        name: "--cui-avatar-badge-ring-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "2px",
      },
      {
        name: "--cui-avatar-badge-ring-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--background)",
      },
      {
        name: "--cui-avatar-badge-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary)",
      },
      {
        name: "--cui-avatar-badge-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary-foreground)",
      },
      {
        name: "--cui-avatar-badge-online-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--success)",
      },
      {
        name: "--cui-avatar-badge-away-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--warning)",
      },
      {
        name: "--cui-avatar-badge-busy-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--destructive)",
      },
      {
        name: "--cui-avatar-badge-offline-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--muted-foreground) l c h / 0.6)",
      },
    ],
    badge: [
      {
        name: "--cui-badge-icon",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "1em",
      },
      {
        name: "--cui-badge-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--nest-radius, var(--radius-control))",
      },
      {
        name: "--cui-badge-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--_badge-color-background)",
      },
      {
        name: "--cui-badge-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--_badge-color-background-hover)",
      },
      {
        name: "--cui-badge-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--_badge-color-foreground)",
      },
      {
        name: "--cui-badge-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-badge-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "1px",
      },
      {
        name: "--cui-badge-font-family",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--font-body)",
      },
      {
        name: "--cui-badge-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-caption)",
      },
      {
        name: "--cui-badge-font-weight",
        syntax: "<number> | normal | bold | bolder | lighter",
        initialValue: "400",
        defaultValue: "var(--font-weight-medium)",
      },
    ],
    breadcrumb: [
      {
        name: "--cui-breadcrumb-list-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-breadcrumb-page-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-breadcrumb-link-hover-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
    ],
    button: [
      {
        name: "--cui-button-press-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--cui-button-hover-background)",
      },
      {
        name: "--cui-button-press-scale",
        syntax: "<number>",
        initialValue: "1",
        defaultValue: "0.96",
      },
      {
        name: "--cui-button-hover-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--cui-button-border-color)",
      },
      {
        name: "--cui-button-open-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--cui-button-hover-border-color)",
      },
      {
        name: "--cui-button-open-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--cui-button-hover-background)",
      },
      {
        name: "--cui-button-open-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--cui-button-hover-foreground)",
      },
      {
        name: "--cui-button-open-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--cui-button-shadow)",
      },
      {
        name: "--cui-button-hover-background-image",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--cui-button-background-image)",
      },
      {
        name: "--cui-button-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-button-hover-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-button-active-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--active-fill)",
      },
      {
        name: "--cui-button-active-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-button-active-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--cui-button-active-background)",
      },
      {
        name: "--cui-button-hover-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--cui-button-shadow)",
      },
      {
        name: "--cui-button-press-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--cui-button-hover-shadow)",
      },
      {
        name: "--cui-button-active-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--cui-button-shadow)",
      },
      {
        name: "--cui-button-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--nest-radius, var(--radius-control))",
      },
      {
        name: "--cui-button-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 1.5)",
      },
      {
        name: "--cui-button-icon",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "1rem",
      },
      {
        name: "--cui-button-height",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--control-h-md)",
      },
      {
        name: "--cui-button-padding-inline",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--padding-x)",
      },
      {
        name: "--cui-button-padding-block",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 1.5)",
      },
      {
        name: "--cui-button-icon-padding-inline",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "max(0px, calc(var(--cui-button-padding-inline) - var(--spacing) * 0.5))",
      },
      {
        name: "--cui-button-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-body)",
      },
      {
        name: "--cui-button-font-weight",
        syntax: "<number> | normal | bold | bolder | lighter",
        initialValue: "400",
        defaultValue: "var(--font-weight-medium)",
      },
      {
        name: "--cui-button-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-button-background-image",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
      {
        name: "--cui-button-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-button-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "0 0 transparent",
      },
      {
        name: "--cui-button-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "0px",
      },
      {
        name: "--cui-button-border-style",
        syntax: "*",
        initialValue: "",
        defaultValue: "solid",
      },
      {
        name: "--cui-button-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--control-rim)",
      },
      {
        name: "--cui-button-backdrop-filter",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
    ],
    "button-group": [
      {
        name: "--cui-button-group-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--nest-radius, var(--radius-control))",
      },
      {
        name: "--cui-button-group-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "inset 0 0 0 var(--control-rim-width) var(--control-rim), var(--shadow-sm)",
      },
      {
        name: "--cui-button-group-text-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--control-fill)",
      },
      {
        name: "--cui-button-group-text-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-button-group-separator-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-button-group-text-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--control-rim)",
      },
      {
        name: "--cui-button-group-text-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-sm)",
      },
    ],
    calendar: [
      {
        name: "--cui-calendar-day-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-control)",
      },
      {
        name: "--cui-calendar-nav-button-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-control)",
      },
      {
        name: "--cui-calendar-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-calendar-today-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--accent)",
      },
      {
        name: "--cui-calendar-selected-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary)",
      },
      {
        name: "--cui-calendar-selected-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary-foreground)",
      },
      {
        name: "--cui-calendar-range-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--accent)",
      },
      {
        name: "--cui-calendar-day-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--control-h-md)",
      },
      {
        name: "--cui-calendar-cell-padding",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "0px",
      },
      {
        name: "--cui-calendar-today-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "0 0 transparent",
      },
      {
        name: "--cui-calendar-weekend-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-calendar-weekend-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-calendar-caption-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-body)",
      },
      {
        name: "--cui-calendar-caption-font-weight",
        syntax: "<number> | normal | bold | bolder | lighter",
        initialValue: "400",
        defaultValue: "var(--font-weight-medium)",
      },
      {
        name: "--cui-calendar-weekday-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-caption)",
      },
      {
        name: "--cui-calendar-outside-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
    ],
    card: [
      {
        name: "--cui-card-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-panel)",
      },
      {
        name: "--cui-card-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card)",
      },
      {
        name: "--cui-card-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card-foreground)",
      },
      {
        name: "--cui-card-section-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--border) l c h / calc(alpha * 0.7))",
      },
      {
        name: "--cui-card-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-card-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-card-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-card-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-sm)",
      },
      {
        name: "--cui-card-backdrop-filter",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
      {
        name: "--cui-card-padding-block",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 6)",
      },
      {
        name: "--cui-card-padding-inline",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 6)",
      },
      {
        name: "--cui-card-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 6)",
      },
      {
        name: "--cui-card-title-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "1em",
      },
    ],
    "channel-strip": [
      {
        name: "--cui-channel-strip-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 24)",
      },
      {
        name: "--cui-channel-strip-body-height",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 40)",
      },
      {
        name: "--cui-channel-strip-separator-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-channel-strip-value-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
    ],
    chart: [
      {
        name: "--cui-chart-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-chart-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card)",
      },
      {
        name: "--cui-chart-line-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "2px",
      },
      {
        name: "--cui-chart-area-opacity",
        syntax: "<number>",
        initialValue: "1",
        defaultValue: "1",
      },
      {
        name: "--cui-chart-hatch-opacity",
        syntax: "<number>",
        initialValue: "1",
        defaultValue: "0.6",
      },
      {
        name: "--cui-chart-hatch-tint-opacity",
        syntax: "<number>",
        initialValue: "1",
        defaultValue: "0.12",
      },
      {
        name: "--cui-chart-tooltip-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--popover)",
      },
      {
        name: "--cui-chart-tooltip-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--popover-foreground)",
      },
      {
        name: "--cui-chart-tooltip-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-chart-tooltip-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-chart-tooltip-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-md)",
      },
      {
        name: "--cui-chart-tooltip-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-md)",
      },
      {
        name: "--cui-chart-tooltip-padding",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 2.5)",
      },
      {
        name: "--cui-chart-legend-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 4)",
      },
      {
        name: "--cui-chart-swatch-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 2.5)",
      },
      {
        name: "--cui-chart-swatch-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--radius-sm) * 0.5)",
      },
      {
        name: "--cui-chart-animation-duration",
        syntax: "<time>",
        initialValue: "0s",
        defaultValue: "calc(var(--duration-slow) * 2)",
      },
      {
        name: "--cui-chart-transition-duration",
        syntax: "<time>",
        initialValue: "0s",
        defaultValue: "var(--duration-slow)",
      },
      {
        name: "--cui-chart-easing",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--ease-emphasized)",
      },
    ],
    "chat-composer": [
      {
        name: "--cui-chat-composer-root-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-chat-composer-shell-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--nest-radius, var(--radius-composer))",
      },
      {
        name: "--cui-chat-composer-shell-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card)",
      },
      {
        name: "--cui-chat-composer-shell-background-image",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
      {
        name: "--cui-chat-composer-shell-backdrop-filter",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
      {
        name: "--cui-chat-composer-shell-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-chat-composer-shell-focus-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--focus-rim)",
      },
      {
        name: "--cui-chat-composer-shell-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-chat-composer-shell-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-md)",
      },
      {
        name: "--cui-chat-composer-input-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card-foreground)",
      },
      {
        name: "--cui-chat-composer-input-placeholder-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-chat-composer-mention-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--primary) l c h / 0.1)",
      },
      {
        name: "--cui-chat-composer-mention-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-popup-item)",
      },
      {
        name: "--cui-chat-composer-mention-icon-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "min(var(--radius-sm), calc(var(--spacing) * 1))",
      },
      {
        name: "--cui-chat-composer-mention-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-chat-composer-mention-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "0px",
      },
    ],
    "chat-composer-attachment": [
      {
        name: "--cui-chat-composer-attachment-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-popover)",
      },
      {
        name: "--cui-chat-composer-attachment-height",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 14)",
      },
      {
        name: "--cui-chat-composer-attachment-list-padding",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3)",
      },
      {
        name: "--cui-chat-composer-attachment-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--popover)",
      },
      {
        name: "--cui-chat-composer-attachment-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--control-rim)",
      },
      {
        name: "--cui-chat-composer-attachment-error-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--destructive) l c h / 0.45)",
      },
      {
        name: "--cui-chat-composer-attachment-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-sm)",
      },
      {
        name: "--cui-chat-composer-attachment-backdrop-filter",
        syntax: "*",
        initialValue: "",
        defaultValue: "blur(var(--backdrop-blur-popover))",
      },
      {
        name: "--cui-chat-composer-attachment-progress-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-chat-composer-attachment-progress-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--background) l c h / var(--overlay-opacity))",
      },
      {
        name: "--cui-chat-composer-attachment-image-outline-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--image-outline)",
      },
      {
        name: "--cui-chat-composer-attachment-preview-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted)",
      },
      {
        name: "--cui-chat-composer-attachment-preview-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
    ],
    "chat-layout": [
      {
        name: "--cui-chat-layout-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-scene)",
      },
      {
        name: "--cui-chat-layout-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--background)",
      },
      {
        name: "--cui-chat-layout-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-chat-layout-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-chat-layout-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-md)",
      },
      {
        name: "--cui-chat-layout-gutter-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 4)",
      },
      {
        name: "--cui-chat-layout-column-max-inline-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "48rem",
      },
      {
        name: "--cui-chat-layout-veil-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--cui-chat-layout-background)",
      },
      {
        name: "--cui-chat-layout-veil-backdrop-filter",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
      {
        name: "--cui-chat-layout-scroll-button-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3)",
      },
      {
        name: "--cui-chat-layout-turn-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 2)",
      },
    ],
    "chat-message": [
      {
        name: "--cui-chat-message-avatar-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "9999px",
      },
      {
        name: "--cui-chat-message-avatar-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card)",
      },
      {
        name: "--cui-chat-message-avatar-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-chat-message-avatar-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-chat-message-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "0px",
      },
      {
        name: "--cui-chat-message-corner-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "0px",
      },
      {
        name: "--cui-chat-message-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-chat-message-background-image",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
      {
        name: "--cui-chat-message-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-chat-message-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-chat-message-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "0px",
      },
      {
        name: "--cui-chat-message-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
      {
        name: "--cui-chat-message-pending-dot-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-chat-message-pending-dot-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 1.5)",
      },
      {
        name: "--cui-chat-message-pending-animation-duration",
        syntax: "<time>",
        initialValue: "0s",
        defaultValue: "calc(var(--duration-slow) * 3)",
      },
      {
        name: "--cui-chat-message-actions-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--radius-control) + min(var(--radius-control), var(--spacing) * 0.5))",
      },
      {
        name: "--cui-chat-message-row-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-chat-message-reaction-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "9999px",
      },
      {
        name: "--cui-chat-message-reaction-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--muted) l c h / 0.7)",
      },
      {
        name: "--cui-chat-message-reaction-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-chat-message-reaction-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-chat-message-reaction-pressed-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--primary) l c h / 0.14)",
      },
      {
        name: "--cui-chat-message-reaction-pressed-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--primary) l c h / 0.55)",
      },
    ],
    "chat-workspace": [
      {
        name: "--cui-chat-workspace-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3)",
      },
      {
        name: "--cui-chat-workspace-island-max-inline-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "44rem",
      },
      {
        name: "--cui-chat-workspace-transcript-block-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "28rem",
      },
      {
        name: "--cui-chat-workspace-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card)",
      },
      {
        name: "--cui-chat-workspace-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card-foreground)",
      },
      {
        name: "--cui-chat-workspace-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-chat-workspace-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-chat-workspace-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue:
          "max(\n      var(--radius-panel),\n      calc(\n        var(--radius-composer) +\n        clamp(0px, var(--radius-composer) * 1000, var(--composer-padding) + var(--cui-chat-workspace-border-width))\n      )\n    )",
      },
      {
        name: "--cui-chat-workspace-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-md)",
      },
      {
        name: "--cui-chat-workspace-handle-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--foreground) l c h / 0.3)",
      },
    ],
    choice: [
      {
        name: "--cui-choice-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 4)",
      },
      {
        name: "--cui-choice-indicator-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--cui-choice-size) * 0.75)",
      },
      {
        name: "--cui-choice-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-sm)",
      },
      {
        name: "--cui-choice-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--control-boundary)",
      },
      {
        name: "--cui-choice-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-choice-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--control-fill)",
      },
      {
        name: "--cui-choice-checked-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary)",
      },
      {
        name: "--cui-choice-checked-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary)",
      },
      {
        name: "--cui-choice-checked-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary-foreground)",
      },
      {
        name: "--cui-choice-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-sm)",
      },
    ],
    code: [
      {
        name: "--cui-code-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "min(var(--radius-panel), calc(var(--control-h-xs) / 2 + var(--cui-code-border-width) + var(--_code-corner-inset)))",
      },
      {
        name: "--cui-code-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--background)",
      },
      {
        name: "--cui-code-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--control-rim)",
      },
      {
        name: "--cui-code-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-code-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-sm)",
      },
      {
        name: "--cui-code-title-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-code-text-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--code-foreground)",
      },
      {
        name: "--cui-code-line-highlight-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--primary) l c h / 0.08)",
      },
      {
        name: "--cui-code-header-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
    ],
    "code-diff": [
      {
        name: "--cui-code-diff-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue:
          "min(\n      var(--radius-panel),\n      calc(var(--control-h-xs) / 2 + var(--cui-code-diff-border-width) + var(--_code-corner-inset))\n    )",
      },
      {
        name: "--cui-code-diff-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-sm)",
      },
      {
        name: "--cui-code-diff-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--background)",
      },
      {
        name: "--cui-code-diff-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--control-rim)",
      },
      {
        name: "--cui-code-diff-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-code-diff-header-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--diff-gutter-bg)",
      },
      {
        name: "--cui-code-diff-header-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-code-diff-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--code-foreground)",
      },
      {
        name: "--cui-code-diff-add-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--diff-add-line)",
      },
      {
        name: "--cui-code-diff-del-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--diff-del-line)",
      },
      {
        name: "--cui-code-diff-add-gutter-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--diff-add-gutter)",
      },
      {
        name: "--cui-code-diff-del-gutter-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--diff-del-gutter)",
      },
      {
        name: "--cui-code-diff-expand-button-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-control)",
      },
      {
        name: "--cui-code-diff-expand-button-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-code-diff-expand-button-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-code-diff-expand-button-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
      {
        name: "--cui-code-diff-expand-button-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-code-diff-expand-button-hover-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-code-diff-selected-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--primary) l c h / 0.12)",
      },
      {
        name: "--cui-code-diff-selected-gutter-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--primary) l c h / 0.24)",
      },
      {
        name: "--cui-code-diff-gutter-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--primary) l c h / 0.12)",
      },
      {
        name: "--cui-code-diff-annotation-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--background)",
      },
    ],
    collapsible: [
      {
        name: "--cui-collapsible-trigger-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-control)",
      },
      {
        name: "--cui-collapsible-trigger-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-collapsible-trigger-padding-inline",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 2)",
      },
      {
        name: "--cui-collapsible-trigger-padding-block",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "0px",
      },
      {
        name: "--cui-collapsible-trigger-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-label)",
      },
      {
        name: "--cui-collapsible-trigger-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-collapsible-trigger-hover-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
    ],
    "color-picker": [
      {
        name: "--cui-color-picker-output-swatch-radius",
        syntax: "<length-percentage>+",
        initialValue: "0px",
        defaultValue: "var(--radius-md)",
      },
      {
        name: "--cui-color-picker-swatch-radius",
        syntax: "<length-percentage>+",
        initialValue: "0px",
        defaultValue: "var(--radius-md)",
      },
      {
        name: "--cui-color-picker-area-radius",
        syntax: "<length-percentage>+",
        initialValue: "0px",
        defaultValue: "min(var(--radius-field), var(--radius-panel))",
      },
      {
        name: "--cui-color-picker-trigger-radius",
        syntax: "<length-percentage>+",
        initialValue: "0px",
        defaultValue: "var(--radius-control)",
      },
      {
        name: "--cui-color-picker-trigger-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "inset 0 0 0 var(--control-rim-width) var(--control-rim)",
      },
      {
        name: "--cui-color-picker-slider-thumb-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "9999px",
      },
      {
        name: "--cui-color-picker-slider-thumb-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-color-picker-ring-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--foreground) l c h / 0.1)",
      },
      {
        name: "--cui-color-picker-slider-thumb-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(1 0 0)",
      },
      {
        name: "--cui-color-picker-swatch-selected-ring-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
    ],
    context: [
      {
        name: "--cui-context-graph-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "9999px",
      },
      {
        name: "--cui-context-legend-indicator-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "9999px",
      },
      {
        name: "--cui-context-segment-system-fill",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--chart-blue)",
      },
      {
        name: "--cui-context-segment-cache-fill",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--chart-yellow)",
      },
      {
        name: "--cui-context-track-fill",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted)",
      },
      {
        name: "--cui-context-segment-tool-fill",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--chart-purple)",
      },
      {
        name: "--cui-context-segment-message-fill",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--chart-green)",
      },
      {
        name: "--cui-context-segment-source-fill",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--chart-orange)",
      },
      {
        name: "--cui-context-segment-reasoning-fill",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--chart-pink)",
      },
      {
        name: "--cui-context-overage-fill",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--destructive-text) l c h / 0.22)",
      },
      {
        name: "--cui-context-limit-marker-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--destructive-text)",
      },
      {
        name: "--cui-context-segment-other-fill",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-context-trigger-track-stroke",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--border) l c h / calc(alpha * 0.7))",
      },
      {
        name: "--cui-context-trigger-value-stroke",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary)",
      },
    ],
    "dockable-panel": [
      {
        name: "--cui-dockable-panel-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue:
          "min(\n      var(--radius-panel),\n      calc(var(--control-h-sm) / 2 + var(--_dockable-panel-header-inset) + var(--cui-dockable-panel-border-width))\n    )",
      },
      {
        name: "--cui-dockable-panel-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card)",
      },
      {
        name: "--cui-dockable-panel-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card-foreground)",
      },
      {
        name: "--cui-dockable-panel-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--border) l c h / calc(alpha * 0.8))",
      },
      {
        name: "--cui-dockable-panel-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-dockable-panel-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-pop)",
      },
      {
        name: "--cui-dockable-panel-dragging-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-modal)",
      },
      {
        name: "--cui-dockable-panel-drop-zone-active-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--primary) l c h / 0.12)",
      },
      {
        name: "--cui-dockable-panel-drop-zone-active-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--primary) l c h / 0.55)",
      },
      {
        name: "--cui-dockable-panel-drop-zone-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--background) l c h / 0.12)",
      },
    ],
    dropzone: [
      {
        name: "--cui-dropzone-surface-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-panel)",
      },
      {
        name: "--cui-dropzone-surface-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card)",
      },
      {
        name: "--cui-dropzone-surface-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-dropzone-surface-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-dropzone-surface-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-dropzone-accept-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary)",
      },
      {
        name: "--cui-dropzone-reject-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--destructive)",
      },
      {
        name: "--cui-dropzone-overlay-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--card) l c h / 0.95)",
      },
      {
        name: "--cui-dropzone-surface-min-block-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 32)",
      },
      {
        name: "--cui-dropzone-surface-padding-block",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 6)",
      },
      {
        name: "--cui-dropzone-surface-padding-inline",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 6)",
      },
      {
        name: "--cui-dropzone-surface-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3)",
      },
    ],
    "dynamic-notification": [
      {
        name: "--cui-dynamic-notification-content-easing",
        syntax: "*",
        initialValue: "",
        defaultValue:
          "linear(\n      0,\n      0.0553 4.55%,\n      0.1795 9.09%,\n      0.328 13.64%,\n      0.4745 18.18%,\n      0.6054 22.73%,\n      0.7148 27.27%,\n      0.8017 31.82%,\n      0.868 36.36%,\n      0.9166 40.91%,\n      0.9509 45.45%,\n      0.9741 50%,\n      0.9891 54.55%,\n      0.9982 59.09%,\n      1.0032 63.64%,\n      1.0056 68.18%,\n      1.0063 72.73%,\n      1.006 77.27%,\n      1.0053 81.82%,\n      1.0044 86.36%,\n      1.0034 90.91%,\n      1.0026 95.45%,\n      1\n    )",
      },
      {
        name: "--cui-dynamic-notification-expanded-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "1.65rem",
      },
      {
        name: "--cui-dynamic-notification-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--control-h-lg) / 2)",
      },
      {
        name: "--cui-dynamic-notification-thinking-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "2.75rem",
      },
      {
        name: "--cui-dynamic-notification-morph-easing",
        syntax: "*",
        initialValue: "",
        defaultValue:
          "linear(\n      0,\n      0.0568 3.85%,\n      0.1888 7.69%,\n      0.351 11.54%,\n      0.5142 15.38%,\n      0.6608 19.23%,\n      0.7824 23.08%,\n      0.8767 26.92%,\n      0.9449 30.77%,\n      0.9908 34.62%,\n      1.0187 38.46%,\n      1.0332 42.31%,\n      1.0382 46.15%,\n      1.0372 50%,\n      1.0327 53.85%,\n      1.0266 57.69%,\n      1.0203 61.54%,\n      1.0145 65.38%,\n      1.0095 69.23%,\n      1.0056 73.08%,\n      1.0027 76.92%,\n      1.0008 80.77%,\n      0.9995 84.62%,\n      0.9988 88.46%,\n      0.9986 92.31%,\n      0.9985 96.15%,\n      1\n    )",
      },
      {
        name: "--cui-dynamic-notification-glass-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(0 0 0 / 0.97)",
      },
      {
        name: "--cui-dynamic-notification-glass-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(1 0 0)",
      },
      {
        name: "--cui-dynamic-notification-glass-ring-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(1 0 0 / 0.12)",
      },
      {
        name: "--cui-dynamic-notification-glass-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-pop)",
      },
      {
        name: "--cui-dynamic-notification-liquid-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(1 0 0)",
      },
      {
        name: "--cui-dynamic-notification-liquid-text-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "0 1px 2px oklch(0 0 0 / 0.25)",
      },
      {
        name: "--cui-dynamic-notification-reply-input-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "9999px",
      },
      {
        name: "--cui-dynamic-notification-surface-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--popover)",
      },
      {
        name: "--cui-dynamic-notification-title-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-dynamic-notification-surface-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--popover-foreground)",
      },
      {
        name: "--cui-dynamic-notification-surface-ring-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-dynamic-notification-surface-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-pop)",
      },
      {
        name: "--cui-dynamic-notification-indicator-end",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(0.7 0.17 250)",
      },
      {
        name: "--cui-dynamic-notification-indicator-middle",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(0.75 0.15 70)",
      },
      {
        name: "--cui-dynamic-notification-indicator-start",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(0.62 0.19 25)",
      },
    ],
    "emoji-picker": [
      {
        name: "--cui-emoji-picker-cell-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--control-h-lg)",
      },
      {
        name: "--cui-emoji-picker-height",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "22rem",
      },
      {
        name: "--cui-emoji-picker-cell-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-control)",
      },
      {
        name: "--cui-emoji-picker-glyph-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "1.25rem",
      },
      {
        name: "--cui-emoji-picker-active-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-emoji-picker-header-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--popover)",
      },
      {
        name: "--cui-emoji-picker-header-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-emoji-picker-header-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-caption)",
      },
      {
        name: "--cui-emoji-picker-search-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-label)",
      },
      {
        name: "--cui-emoji-picker-search-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--control-fill)",
      },
      {
        name: "--cui-emoji-picker-search-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-emoji-picker-search-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--control-rim)",
      },
      {
        name: "--cui-emoji-picker-search-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--nest-radius, var(--radius-control))",
      },
      {
        name: "--cui-emoji-picker-skin-tone-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--nest-radius, var(--radius-control))",
      },
      {
        name: "--cui-emoji-picker-search-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-inset)",
      },
    ],
    empty: [
      {
        name: "--cui-empty-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-panel)",
      },
      {
        name: "--cui-empty-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-empty-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-empty-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-empty-border-style",
        syntax: "*",
        initialValue: "",
        defaultValue: "solid",
      },
      {
        name: "--cui-empty-media-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-control)",
      },
      {
        name: "--cui-empty-media-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted)",
      },
      {
        name: "--cui-empty-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
      {
        name: "--cui-empty-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-empty-description-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-empty-media-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-empty-padding",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 6)",
      },
      {
        name: "--cui-empty-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 6)",
      },
      {
        name: "--cui-empty-header-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 2)",
      },
      {
        name: "--cui-empty-content-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 2)",
      },
      {
        name: "--cui-empty-content-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "24rem",
      },
      {
        name: "--cui-empty-media-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 10)",
      },
      {
        name: "--cui-empty-media-icon-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 5)",
      },
      {
        name: "--cui-empty-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-body)",
      },
      {
        name: "--cui-empty-title-font-weight",
        syntax: "<number> | normal | bold | bolder | lighter",
        initialValue: "400",
        defaultValue: "var(--font-weight-medium)",
      },
      {
        name: "--cui-empty-media-background-image",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
    ],
    field: [
      {
        name: "--cui-field-label-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-control)",
      },
      {
        name: "--cui-field-label-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-field-label-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-field-label-checked-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--primary) l c h / 0.06)",
      },
      {
        name: "--cui-field-label-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-field-label-checked-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary)",
      },
      {
        name: "--cui-field-label-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-field-label-padding-block",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3)",
      },
      {
        name: "--cui-field-label-padding-inline",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3)",
      },
      {
        name: "--cui-field-legend-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-field-legend-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-label)",
      },
      {
        name: "--cui-field-legend-font-weight",
        syntax: "<number> | normal | bold | bolder | lighter",
        initialValue: "400",
        defaultValue: "var(--font-weight-semibold)",
      },
      {
        name: "--cui-field-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--nest-radius, var(--radius-control))",
      },
      {
        name: "--cui-field-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--control-fill)",
      },
      {
        name: "--cui-field-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-field-affordance-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-field-affordance-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "0 0 transparent",
      },
      {
        name: "--cui-field-affordance-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-field-affordance-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-field-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-field-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--control-rim)",
      },
      {
        name: "--cui-field-focus-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--focus-rim)",
      },
      {
        name: "--cui-field-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-field-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-inset)",
      },
      {
        name: "--cui-field-backdrop-filter",
        syntax: "*",
        initialValue: "",
        defaultValue: "blur(0px)",
      },
      {
        name: "--cui-field-height",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--control-h-md)",
      },
      {
        name: "--cui-field-padding-inline",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--padding-x)",
      },
      {
        name: "--cui-field-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-body)",
      },
      {
        name: "--cui-field-font-weight",
        syntax: "<number> | normal | bold | bolder | lighter",
        initialValue: "400",
        defaultValue: "var(--font-weight-normal)",
      },
      {
        name: "--cui-field-font-family",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--font-body)",
      },
      {
        name: "--cui-field-group-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-panel)",
      },
      {
        name: "--cui-field-group-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card)",
      },
      {
        name: "--cui-field-group-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-field-group-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "1px",
      },
      {
        name: "--cui-field-group-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "0 0 transparent",
      },
      {
        name: "--cui-field-group-padding-block",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3)",
      },
      {
        name: "--cui-field-group-padding-inline",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 4)",
      },
      {
        name: "--cui-field-group-separator-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-field-group-separator-inset",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "0px",
      },
      {
        name: "--cui-field-label-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-label)",
      },
      {
        name: "--cui-field-label-font-weight",
        syntax: "<number> | normal | bold | bolder | lighter",
        initialValue: "400",
        defaultValue: "var(--font-weight-medium)",
      },
      {
        name: "--cui-field-description-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-caption)",
      },
    ],
    "filter-bar": [
      {
        name: "--cui-filter-bar-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--control-fill)",
      },
      {
        name: "--cui-filter-bar-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-filter-bar-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--control-rim)",
      },
      {
        name: "--cui-filter-bar-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-filter-bar-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-control)",
      },
      {
        name: "--cui-filter-bar-height",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--control-h-sm)",
      },
      {
        name: "--cui-filter-bar-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 1.5)",
      },
      {
        name: "--cui-filter-bar-padding-inline",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 2)",
      },
      {
        name: "--cui-filter-bar-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-label)",
      },
      {
        name: "--cui-filter-bar-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-filter-bar-remove-icon",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3)",
      },
      {
        name: "--cui-filter-bar-icon",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3.5)",
      },
    ],
    flow: [
      {
        name: "--cui-flow-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--canvas)",
      },
      {
        name: "--cui-flow-grid-dot-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--canvas-grid-dot)",
      },
      {
        name: "--cui-flow-edge-stroke",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--muted-foreground) l c h / 0.6)",
      },
      {
        name: "--cui-flow-selected-edge-stroke",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary)",
      },
      {
        name: "--cui-flow-edge-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "1.5px",
      },
      {
        name: "--cui-flow-node-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card)",
      },
      {
        name: "--cui-flow-node-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card-foreground)",
      },
      {
        name: "--cui-flow-node-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-flow-node-hover-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--foreground) l c h / 0.2)",
      },
      {
        name: "--cui-flow-node-selected-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary)",
      },
      {
        name: "--cui-flow-node-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-flow-node-body-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-flow-node-body-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "0px",
      },
      {
        name: "--cui-flow-node-body-padding-inline",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3)",
      },
      {
        name: "--cui-flow-node-body-padding-block",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "0px",
      },
      {
        name: "--cui-flow-node-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-panel)",
      },
      {
        name: "--cui-flow-node-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-sm)",
      },
      {
        name: "--cui-flow-handle-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 2)",
      },
      {
        name: "--cui-flow-handle-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--background)",
      },
      {
        name: "--cui-flow-handle-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-flow-handle-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-flow-handle-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "9999px",
      },
      {
        name: "--cui-flow-edge-label-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--background)",
      },
      {
        name: "--cui-flow-edge-label-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-flow-edge-label-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-flow-edge-label-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-flow-edge-label-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "9999px",
      },
      {
        name: "--cui-flow-controls-item-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "min(var(--radius-sm), calc(var(--control-h-sm) / 2))",
      },
      {
        name: "--cui-flow-controls-padding",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 1)",
      },
      {
        name: "--cui-flow-controls-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue:
          "calc(\n      var(--cui-flow-controls-item-radius) +\n      clamp(0px, calc(var(--cui-flow-controls-item-radius) * 1000), var(--cui-flow-controls-padding))\n    )",
      },
      {
        name: "--cui-flow-controls-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card)",
      },
      {
        name: "--cui-flow-controls-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-flow-controls-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-sm)",
      },
    ],
    "gradient-editor": [
      {
        name: "--cui-gradient-editor-preview-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "min(var(--radius-field), var(--radius-panel))",
      },
      {
        name: "--cui-gradient-editor-preview-ring-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--border) l c h / calc(alpha * 0.6))",
      },
      {
        name: "--cui-gradient-editor-track-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "9999px",
      },
      {
        name: "--cui-gradient-editor-stop-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "9999px",
      },
      {
        name: "--cui-gradient-editor-stop-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(1 0 0)",
      },
      {
        name: "--cui-gradient-editor-stop-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "2px",
      },
      {
        name: "--cui-gradient-editor-stop-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "0 0 0 1px oklch(from var(--foreground) l c h / 0.4)",
      },
    ],
    "icon-picker": [
      {
        name: "--cui-icon-picker-cell-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--control-h-lg)",
      },
      {
        name: "--cui-icon-picker-cell-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-control)",
      },
      {
        name: "--cui-icon-picker-icon-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 4)",
      },
      {
        name: "--cui-icon-picker-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-icon-picker-cell-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-icon-picker-cell-pressed-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--active-fill)",
      },
    ],
    "infinite-canvas": [
      {
        name: "--cui-infinite-canvas-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue:
          "max(\n      var(--radius-panel),\n      calc(var(--_infinite-canvas-controls-radius) + clamp(0px, calc(var(--_infinite-canvas-controls-radius) * 1000), var(--spacing) * 2))\n    )",
      },
      {
        name: "--cui-infinite-canvas-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--canvas)",
      },
      {
        name: "--cui-infinite-canvas-grid-dot-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--canvas-grid-dot)",
      },
      {
        name: "--cui-infinite-canvas-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-infinite-canvas-padding",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue:
          "max(\n      calc(var(--spacing) * 2),\n      calc(var(--_infinite-canvas-radius) - var(--_infinite-canvas-controls-radius))\n    )",
      },
    ],
    "inline-attachment": [
      {
        name: "--cui-inline-attachment-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue:
          "min(\n      var(--radius-field),\n      calc(var(--cui-inline-attachment-padding) + var(--_inline-attachment-content-line-height) / 2 + var(--spacing))\n    )",
      },
      {
        name: "--cui-inline-attachment-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card)",
      },
      {
        name: "--cui-inline-attachment-ring-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-inline-attachment-error-ring-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--destructive) l c h / 0.45)",
      },
      {
        name: "--cui-inline-attachment-padding",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3)",
      },
      {
        name: "--cui-inline-attachment-document-padding",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 5)",
      },
      {
        name: "--cui-inline-attachment-document-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted)",
      },
      {
        name: "--cui-inline-attachment-document-background-image",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
      {
        name: "--cui-inline-attachment-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-sm)",
      },
      {
        name: "--cui-inline-attachment-hover-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-md)",
      },
      {
        name: "--cui-inline-attachment-content-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue:
          "max(\n      var(--radius-sm),\n      calc(var(--cui-inline-attachment-radius) - var(--cui-inline-attachment-padding))\n    )",
      },
      {
        name: "--cui-inline-attachment-content-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--background) l c h / 0.85)",
      },
      {
        name: "--cui-inline-attachment-content-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-inline-attachment-content-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-sm)",
      },
      {
        name: "--cui-inline-attachment-image-outline-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--image-outline)",
      },
      {
        name: "--cui-inline-attachment-document-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
    ],
    "inline-citation": [
      {
        name: "--cui-inline-citation-trigger-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "9999px",
      },
      {
        name: "--cui-inline-citation-trigger-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--muted) l c h / 0.55)",
      },
      {
        name: "--cui-inline-citation-trigger-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-inline-citation-trigger-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-inline-citation-trigger-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-inline-citation-trigger-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-inline-citation-trigger-hover-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-inline-citation-navigation-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--muted) l c h / 0.45)",
      },
      {
        name: "--cui-inline-citation-quote-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--muted) l c h / 0.55)",
      },
      {
        name: "--cui-inline-citation-quote-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-control)",
      },
      {
        name: "--cui-inline-citation-favicon-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted)",
      },
      {
        name: "--cui-inline-citation-favicon-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * -1)",
      },
      {
        name: "--cui-inline-citation-favicon-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "9999px",
      },
    ],
    item: [
      {
        name: "--cui-item-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-control)",
      },
      {
        name: "--cui-item-media-icon-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 5)",
      },
      {
        name: "--cui-item-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-item-current-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--active-fill)",
      },
      {
        name: "--cui-item-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-item-selected-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--cui-item-current-background)",
      },
      {
        name: "--cui-item-selected-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--cui-item-foreground)",
      },
      {
        name: "--cui-item-dragging-opacity",
        syntax: "<number>",
        initialValue: "1",
        defaultValue: "0.5",
      },
      {
        name: "--cui-item-drop-target-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "inset 0 0 0 var(--focus-ring-width) var(--primary)",
      },
      {
        name: "--cui-item-hover-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--_item-border-color)",
      },
      {
        name: "--cui-item-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "0px",
      },
      {
        name: "--cui-item-active-scale",
        syntax: "<number>",
        initialValue: "1",
        defaultValue: "0.99",
      },
      {
        name: "--cui-item-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3)",
      },
      {
        name: "--cui-item-padding-block",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3)",
      },
      {
        name: "--cui-item-padding-inline",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3)",
      },
      {
        name: "--cui-item-description-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-body)",
      },
      {
        name: "--cui-item-description-line-height",
        syntax: "<number> | <length-percentage> | normal",
        initialValue: "1.5",
        defaultValue: "var(--leading-relaxed)",
      },
      {
        name: "--cui-item-description-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-item-media-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
    ],
    kbd: [
      {
        name: "--cui-kbd-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-control)",
      },
      {
        name: "--cui-kbd-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--_kbd-background)",
      },
      {
        name: "--cui-kbd-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--_kbd-foreground)",
      },
      {
        name: "--cui-kbd-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--_kbd-border-color)",
      },
      {
        name: "--cui-kbd-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--_kbd-shadow)",
      },
      {
        name: "--cui-kbd-padding-inline",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 1.5)",
      },
      {
        name: "--cui-kbd-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-micro)",
      },
      {
        name: "--cui-kbd-font-weight",
        syntax: "<number> | normal | bold | bolder | lighter",
        initialValue: "400",
        defaultValue: "var(--font-weight-medium)",
      },
    ],
    label: [
      {
        name: "--cui-label-root-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
    ],
    markdown: [
      {
        name: "--cui-markdown-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--foreground) l c h / 0.9)",
      },
      {
        name: "--cui-markdown-blockquote-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-markdown-blockquote-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-markdown-inline-code-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--foreground) l c h / 0.08)",
      },
      {
        name: "--cui-markdown-inline-code-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-markdown-inline-code-radius",
        syntax: "<length-percentage>+",
        initialValue: "0px",
        defaultValue: "var(--radius-sm)",
      },
      {
        name: "--cui-markdown-link-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary-text)",
      },
      {
        name: "--cui-markdown-image-outline-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--image-outline)",
      },
      {
        name: "--cui-markdown-table-cell-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-markdown-table-header-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted)",
      },
      {
        name: "--cui-markdown-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-body)",
      },
      {
        name: "--cui-markdown-line-height",
        syntax: "<number> | <length-percentage> | normal",
        initialValue: "1.5",
        defaultValue: "var(--leading-relaxed)",
      },
      {
        name: "--cui-markdown-flow-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 4)",
      },
      {
        name: "--cui-markdown-heading-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 6)",
      },
    ],
    "markdown-block": [
      {
        name: "--cui-markdown-block-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-panel)",
      },
      {
        name: "--cui-markdown-block-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--background)",
      },
      {
        name: "--cui-markdown-block-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-markdown-block-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-markdown-block-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-sm)",
      },
      {
        name: "--cui-markdown-block-header-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-markdown-block-header-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-markdown-block-icon-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--foreground) l c h / 0.08)",
      },
    ],
    "markdown-editor": [
      {
        name: "--cui-markdown-editor-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--background)",
      },
      {
        name: "--cui-markdown-editor-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-markdown-editor-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-markdown-editor-focus-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--focus-rim)",
      },
      {
        name: "--cui-markdown-editor-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-panel)",
      },
      {
        name: "--cui-markdown-editor-padding",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 4)",
      },
      {
        name: "--cui-markdown-editor-gutter-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--control-h-xs)",
      },
      {
        name: "--cui-markdown-editor-min-height",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 32)",
      },
      {
        name: "--cui-markdown-editor-max-height",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "60dvh",
      },
      {
        name: "--cui-markdown-editor-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3)",
      },
      {
        name: "--cui-markdown-editor-muted-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-markdown-editor-code-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted)",
      },
      {
        name: "--cui-markdown-editor-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-markdown-editor-table-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-markdown-editor-table-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-markdown-editor-table-selection-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--active-fill)",
      },
    ],
    "model-switcher": [],
    "morphing-panel": [
      {
        name: "--cui-morphing-panel-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-control)",
      },
      {
        name: "--cui-morphing-panel-open-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-panel)",
      },
      {
        name: "--cui-morphing-panel-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card)",
      },
      {
        name: "--cui-morphing-panel-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card-foreground)",
      },
      {
        name: "--cui-morphing-panel-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--border) l c h / calc(alpha * 0.8))",
      },
      {
        name: "--cui-morphing-panel-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-md)",
      },
      {
        name: "--cui-morphing-panel-open-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-pop)",
      },
      {
        name: "--cui-morphing-panel-trigger-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-morphing-panel-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
    ],
    "page-layout": [
      {
        name: "--cui-page-layout-article-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "40rem",
      },
      {
        name: "--cui-page-layout-aside-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "11.25rem",
      },
      {
        name: "--cui-page-layout-padding-inline",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 5)",
      },
      {
        name: "--cui-page-layout-padding-block",
        syntax: "<length-percentage>+",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 10) calc(var(--spacing) * 24)",
      },
      {
        name: "--cui-page-layout-column-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 5)",
      },
      {
        name: "--cui-page-layout-header-start-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 10)",
      },
      {
        name: "--cui-page-layout-header-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 8)",
      },
      {
        name: "--cui-page-layout-header-column-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 4)",
      },
      {
        name: "--cui-page-layout-title-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-heading-1)",
      },
      {
        name: "--cui-page-layout-header-row-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 2)",
      },
      {
        name: "--cui-page-layout-size",
        syntax: "<length-percentage> | none",
        initialValue: "none",
        defaultValue: "calc(var(--cui-page-layout-article-size) + var(--cui-page-layout-padding-inline) * 2)",
      },
      {
        name: "--cui-page-layout-sticky-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "0px",
      },
      {
        name: "--cui-page-layout-floating-inset",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 2)",
      },
      {
        name: "--cui-page-layout-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--canvas)",
      },
      {
        name: "--cui-page-layout-sticky-header-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--cui-page-layout-background) l c h / 0.85)",
      },
      {
        name: "--cui-page-layout-sticky-header-backdrop-filter",
        syntax: "*",
        initialValue: "",
        defaultValue: "blur(12px)",
      },
    ],
    pagination: [
      {
        name: "--cui-pagination-link-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-control)",
      },
      {
        name: "--cui-pagination-link-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-pagination-link-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-pagination-link-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-pagination-link-active-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--cui-pagination-link-foreground)",
      },
      {
        name: "--cui-pagination-link-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "0 0 transparent",
      },
      {
        name: "--cui-pagination-link-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-body)",
      },
      {
        name: "--cui-pagination-link-height",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--control-h-sm)",
      },
      {
        name: "--cui-pagination-link-active-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--control-fill)",
      },
      {
        name: "--cui-pagination-link-active-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-pagination-link-active-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-sm)",
      },
    ],
    "phone-input": [
      {
        name: "--cui-phone-input-country-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-phone-input-country-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-phone-input-trigger-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-phone-input-trigger-focus-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-phone-input-metadata-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-phone-input-chevron-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
    ],
    popup: [
      {
        name: "--cui-popup-title-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--cui-popup-foreground)",
      },
      {
        name: "--cui-popup-title-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-heading-3)",
      },
      {
        name: "--cui-popup-title-font-weight",
        syntax: "<number> | normal | bold | bolder | lighter",
        initialValue: "400",
        defaultValue: "var(--font-weight-semibold)",
      },
      {
        name: "--cui-popup-title-line-height",
        syntax: "<number> | <length-percentage> | normal",
        initialValue: "1.5",
        defaultValue: "var(--text-heading-3--line-height)",
      },
      {
        name: "--cui-popup-title-letter-spacing",
        syntax: "<length> | normal",
        initialValue: "0px",
        defaultValue: "-0.025em",
      },
      {
        name: "--cui-popup-description-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-popup-description-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-body)",
      },
      {
        name: "--cui-popup-close-inset",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3)",
      },
      {
        name: "--cui-popup-handle-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--muted-foreground) l c h / 0.3)",
      },
      {
        name: "--cui-popup-handle-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "9999px",
      },
      {
        name: "--cui-popup-item-inset",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 8)",
      },
      {
        name: "--cui-popup-label-padding-block",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--cui-popup-item-padding-block)",
      },
      {
        name: "--cui-popup-label-padding-inline",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--cui-popup-item-padding-inline)",
      },
      {
        name: "--cui-popup-label-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-micro)",
      },
      {
        name: "--cui-popup-label-font-weight",
        syntax: "<number> | normal | bold | bolder | lighter",
        initialValue: "400",
        defaultValue: "var(--font-weight-medium)",
      },
      {
        name: "--cui-popup-label-letter-spacing",
        syntax: "<length> | normal",
        initialValue: "0px",
        defaultValue: "0.08em",
      },
      {
        name: "--cui-popup-label-text-transform",
        syntax: "none | uppercase | lowercase | capitalize",
        initialValue: "none",
        defaultValue: "uppercase",
      },
      {
        name: "--cui-popup-separator-inset",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--popover-padding) * -1)",
      },
      {
        name: "--cui-popup-shortcut-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-body)",
      },
      {
        name: "--cui-popup-shortcut-letter-spacing",
        syntax: "<length> | normal",
        initialValue: "0px",
        defaultValue: "0.02em",
      },
      {
        name: "--cui-popup-separator-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 1)",
      },
      {
        name: "--cui-popup-submenu-indicator-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--cui-popup-item-foreground)",
      },
      {
        name: "--cui-popup-command-padding",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "0px",
      },
      {
        name: "--cui-popup-command-heading-padding-block",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 1.5)",
      },
      {
        name: "--cui-popup-command-heading-padding-inline",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 2)",
      },
      {
        name: "--cui-popup-command-heading-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-caption)",
      },
      {
        name: "--cui-popup-command-heading-letter-spacing",
        syntax: "<length> | normal",
        initialValue: "0px",
        defaultValue: "calc(var(--cui-popup-command-heading-font-size) * 0.08)",
      },
      {
        name: "--cui-popup-command-heading-text-transform",
        syntax: "none | uppercase | lowercase | capitalize",
        initialValue: "none",
        defaultValue: "uppercase",
      },
      {
        name: "--cui-popup-dialog-max-inline-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "32rem",
      },
      {
        name: "--cui-popup-list-max-height",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "20rem",
      },
      {
        name: "--cui-popup-item-description-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-popup-item-description-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-label)",
      },
      {
        name: "--cui-popup-shortcut-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-popup-tooltip-arrow-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "min(var(--radius-sm), 3px)",
      },
      {
        name: "--cui-popup-shortcut-highlight-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--cui-popup-item-highlight-foreground)",
      },
      {
        name: "--cui-popup-submenu-indicator-highlight-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--cui-popup-item-highlight-foreground)",
      },
      {
        name: "--cui-popup-status-success-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--success-text)",
      },
      {
        name: "--cui-popup-status-warning-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--warning-text)",
      },
      {
        name: "--cui-popup-status-info-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--info-text)",
      },
      {
        name: "--cui-popup-status-error-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--destructive)",
      },
      {
        name: "--cui-popup-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-popover)",
      },
      {
        name: "--cui-popup-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--popover)",
      },
      {
        name: "--cui-popup-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--popover-foreground)",
      },
      {
        name: "--cui-popup-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--control-rim)",
      },
      {
        name: "--cui-popup-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-popup-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-pop)",
      },
      {
        name: "--cui-popup-backdrop-filter",
        syntax: "*",
        initialValue: "",
        defaultValue: "blur(var(--backdrop-blur-popover))",
      },
      {
        name: "--cui-popup-backdrop-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--foreground) l c h / var(--overlay-opacity))",
      },
      {
        name: "--cui-popup-backdrop-blur",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--backdrop-blur-overlay)",
      },
      {
        name: "--cui-popup-item-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-popup-item-fit)",
      },
      {
        name: "--cui-popup-item-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-body)",
      },
      {
        name: "--cui-popup-item-icon-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "1rem",
      },
      {
        name: "--cui-popup-item-padding-block",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 1)",
      },
      {
        name: "--cui-popup-item-padding-inline",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--padding-x) * 0.5)",
      },
      {
        name: "--cui-popup-item-min-height",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "max(var(--target-min), var(--control-h-xs))",
      },
      {
        name: "--cui-popup-item-highlight-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
      {
        name: "--cui-popup-item-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-popup-item-highlight-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-popup-item-highlight-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--cui-popup-item-foreground)",
      },
      {
        name: "--cui-popup-item-highlight-muted-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-popup-item-disabled-opacity",
        syntax: "<number>",
        initialValue: "1",
        defaultValue: "var(--disabled-opacity)",
      },
      {
        name: "--cui-popup-separator-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--cui-popup-border-color)",
      },
    ],
    "progressive-blur": [
      {
        name: "--cui-progressive-blur-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "3rem",
      },
      {
        name: "--cui-progressive-blur-backdrop-blur",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "16px",
      },
      {
        name: "--cui-progressive-blur-fade-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "0.5rem",
      },
      {
        name: "--cui-progressive-blur-transition-duration",
        syntax: "<time>",
        initialValue: "0s",
        defaultValue: "var(--duration-base)",
      },
      {
        name: "--cui-progressive-blur-transition-delay",
        syntax: "<time>",
        initialValue: "0s",
        defaultValue: "calc(var(--cui-progressive-blur-transition-duration) * 0.06)",
      },
    ],
    range: [
      {
        name: "--cui-range-level-warning-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--warning)",
      },
      {
        name: "--cui-range-level-clip-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--destructive)",
      },
      {
        name: "--cui-range-level-muted-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-range-level-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 2)",
      },
      {
        name: "--cui-range-level-scale-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-range-indeterminate-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "40%",
      },
      {
        name: "--cui-range-indeterminate-animation-duration",
        syntax: "<time>",
        initialValue: "0s",
        defaultValue: "calc(var(--duration-loop) * 1.5)",
      },
      {
        name: "--cui-range-track-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 2)",
      },
      {
        name: "--cui-range-track-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "9999px",
      },
      {
        name: "--cui-range-track-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted)",
      },
      {
        name: "--cui-range-indicator-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--cui-range-track-radius)",
      },
      {
        name: "--cui-range-indicator-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary)",
      },
      {
        name: "--cui-range-thumb-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "9999px",
      },
      {
        name: "--cui-range-thumb-inline-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3.5)",
      },
      {
        name: "--cui-range-thumb-block-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3.5)",
      },
      {
        name: "--cui-range-thumb-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--background)",
      },
      {
        name: "--cui-range-thumb-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--control-rim)",
      },
      {
        name: "--cui-range-thumb-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-sm)",
      },
      {
        name: "--cui-range-label-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-range-value-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-range-value-dragging-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-range-track-dragging-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--active-fill)",
      },
      {
        name: "--cui-range-indicator-dragging-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary)",
      },
      {
        name: "--cui-range-thumb-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--cui-range-thumb-background)",
      },
      {
        name: "--cui-range-thumb-dragging-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--cui-range-thumb-background)",
      },
      {
        name: "--cui-range-thumb-dragging-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-md)",
      },
      {
        name: "--cui-range-tick-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--foreground) l c h / 0.15)",
      },
      {
        name: "--cui-range-tick-dragging-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--foreground) l c h / 0.25)",
      },
    ],
    resizable: [
      {
        name: "--cui-resizable-group-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card)",
      },
      {
        name: "--cui-resizable-group-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-panel)",
      },
      {
        name: "--cui-resizable-group-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-resizable-group-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-resizable-handle-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--foreground) l c h / 0.25)",
      },
      {
        name: "--cui-resizable-handle-active-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--foreground) l c h / 0.4)",
      },
      {
        name: "--cui-resizable-grip-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-sm)",
      },
      {
        name: "--cui-resizable-grip-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card)",
      },
      {
        name: "--cui-resizable-grip-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-resizable-handle-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
    ],
    "resize-handle": [
      {
        name: "--cui-resize-handle-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "10px",
      },
      {
        name: "--cui-resize-handle-hit-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--target-min)",
      },
      {
        name: "--cui-resize-handle-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--background)",
      },
      {
        name: "--cui-resize-handle-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--primary) l c h / 0.1)",
      },
      {
        name: "--cui-resize-handle-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary)",
      },
      {
        name: "--cui-resize-handle-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-resize-handle-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "0px",
      },
      {
        name: "--cui-resize-handle-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
    ],
    reveal: [
      {
        name: "--cui-reveal-hidden-opacity",
        syntax: "<number>",
        initialValue: "1",
        defaultValue: "0",
      },
    ],
    "rich-tooltip": [
      {
        name: "--cui-rich-tooltip-content-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary)",
      },
      {
        name: "--cui-rich-tooltip-content-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary-foreground)",
      },
      {
        name: "--cui-rich-tooltip-content-radius",
        syntax: "<length-percentage>+",
        initialValue: "0px",
        defaultValue: "var(--radius-popover)",
      },
      {
        name: "--cui-rich-tooltip-content-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue:
          "inset 0 1px 0\n      oklch(from var(--shadow-highlight) l c h / calc(alpha * var(--shadow-opacity) * min(var(--shadow-size), 1))), 0 calc(\n        0.5px *\n        var(--shadow-size) *\n        var(--shadow-popover-multiplier) *\n        var(--shadow-y)\n      )\n      calc(0.75px * var(--shadow-size) * var(--shadow-popover-multiplier))\n      calc(-0.25px * var(--shadow-size) * var(--shadow-popover-multiplier))\n      oklch(from var(--shadow-color) l c h / calc(0.04 * var(--shadow-opacity))), 0 calc(\n        1.5px *\n        var(--shadow-size) *\n        var(--shadow-popover-multiplier) *\n        var(--shadow-y)\n      )\n      calc(3px * var(--shadow-size) * var(--shadow-popover-multiplier))\n      calc(-0.75px * var(--shadow-size) * var(--shadow-popover-multiplier))\n      oklch(from var(--shadow-color) l c h / calc(0.05 * var(--shadow-opacity))), 0 calc(\n        3px *\n        var(--shadow-size) *\n        var(--shadow-popover-multiplier) *\n        var(--shadow-y)\n      )\n      calc(6px * var(--shadow-size) * var(--shadow-popover-multiplier))\n      calc(-1.5px * var(--shadow-size) * var(--shadow-popover-multiplier))\n      oklch(from var(--shadow-color) l c h / calc(0.06 * var(--shadow-opacity))), 0 calc(\n        6px *\n        var(--shadow-size) *\n        var(--shadow-popover-multiplier) *\n        var(--shadow-y)\n      )\n      calc(14px * var(--shadow-size) * var(--shadow-popover-multiplier))\n      calc(-3px * var(--shadow-size) * var(--shadow-popover-multiplier))\n      oklch(from var(--shadow-color) l c h / calc(0.07 * var(--shadow-opacity)))",
      },
      {
        name: "--cui-rich-tooltip-dot-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "currentcolor",
      },
      {
        name: "--cui-rich-tooltip-action-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-control)",
      },
      {
        name: "--cui-rich-tooltip-action-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-rich-tooltip-action-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from currentColor l c h / 0.15)",
      },
      {
        name: "--cui-rich-tooltip-action-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "currentColor",
      },
      {
        name: "--cui-rich-tooltip-focus-ring-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--cui-rich-tooltip-content-foreground)",
      },
    ],
    "scroll-area": [
      {
        name: "--cui-scroll-area-scrollbar-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 1.5)",
      },
      {
        name: "--cui-scroll-area-thumb-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "9999px",
      },
      {
        name: "--cui-scroll-area-thumb-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--foreground) l c h / 0.4)",
      },
      {
        name: "--cui-scroll-area-thumb-background-image",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
      {
        name: "--cui-scroll-area-button-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-scroll-area-button-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-scroll-area-button-background-image",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
      {
        name: "--cui-scroll-area-button-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-scroll-area-corner-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
    ],
    separator: [
      {
        name: "--cui-separator-root-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
    ],
    sidebar: [
      {
        name: "--cui-sidebar-nav-height",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "4.5rem",
      },
      {
        name: "--cui-sidebar-nav-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--sidebar)",
      },
      {
        name: "--cui-sidebar-nav-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--sidebar-foreground)",
      },
      {
        name: "--cui-sidebar-nav-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--sidebar-border)",
      },
      {
        name: "--cui-sidebar-nav-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-sidebar-nav-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-md)",
      },
      {
        name: "--cui-sidebar-nav-item-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-control)",
      },
      {
        name: "--cui-sidebar-nav-item-active-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--active-fill)",
      },
      {
        name: "--cui-sidebar-nav-item-active-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-sidebar-nav-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3)",
      },
      {
        name: "--cui-sidebar-icon-rail-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "1px",
      },
      {
        name: "--cui-sidebar-icon-rail-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--sidebar-border)",
      },
      {
        name: "--cui-sidebar-raised-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--cui-sidebar-inset-background)",
      },
      {
        name: "--cui-sidebar-raised-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--cui-sidebar-inset-border-width)",
      },
      {
        name: "--cui-sidebar-raised-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--cui-sidebar-inset-border-color)",
      },
      {
        name: "--cui-sidebar-raised-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--cui-sidebar-inset-radius)",
      },
      {
        name: "--cui-sidebar-raised-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--cui-sidebar-inset-shadow)",
      },
      {
        name: "--cui-sidebar-inner-floating-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-sidebar-inner-floating-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-panel)",
      },
      {
        name: "--cui-sidebar-inner-floating-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-md)",
      },
      {
        name: "--cui-sidebar-skip-link-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--background)",
      },
      {
        name: "--cui-sidebar-skip-link-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-sidebar-skip-link-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-control)",
      },
      {
        name: "--cui-sidebar-skip-link-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-md)",
      },
      {
        name: "--cui-sidebar-menu-badge-height",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 5)",
      },
      {
        name: "--cui-sidebar-menu-badge-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--sidebar-foreground) l c h / 0.08)",
      },
      {
        name: "--cui-sidebar-menu-badge-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--sidebar-foreground)",
      },
      {
        name: "--cui-sidebar-header-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "1px",
      },
      {
        name: "--cui-sidebar-header-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--sidebar-border)",
      },
      {
        name: "--cui-sidebar-rail-divider-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-sidebar-menu-badge-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "9999px",
      },
      {
        name: "--cui-sidebar-menu-button-icon-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "currentColor",
      },
      {
        name: "--cui-sidebar-menu-button-active-icon-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "currentColor",
      },
      {
        name: "--cui-sidebar-menu-button-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-sidebar-menu-button-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "0 0 transparent",
      },
      {
        name: "--cui-sidebar-wrapper-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-sidebar-wrapper-background-image",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
      {
        name: "--cui-sidebar-inner-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--sidebar)",
      },
      {
        name: "--cui-sidebar-inner-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--sidebar-border)",
      },
      {
        name: "--cui-sidebar-inner-background-image",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
      {
        name: "--cui-sidebar-inner-backdrop-filter",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
      {
        name: "--cui-sidebar-container-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "1px",
      },
      {
        name: "--cui-sidebar-inner-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "0px",
      },
      {
        name: "--cui-sidebar-inner-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "0px",
      },
      {
        name: "--cui-sidebar-inner-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "0 0 transparent",
      },
      {
        name: "--cui-sidebar-header-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-sidebar-header-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "0 0 transparent",
      },
      {
        name: "--cui-sidebar-inset-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--background)",
      },
      {
        name: "--cui-sidebar-inset-background-image",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
      {
        name: "--cui-sidebar-inset-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-sm)",
      },
      {
        name: "--cui-sidebar-inset-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--sidebar-border)",
      },
      {
        name: "--cui-sidebar-inset-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "0px",
      },
      {
        name: "--cui-sidebar-inset-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-xl)",
      },
      {
        name: "--cui-sidebar-inset-inset",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 2)",
      },
      {
        name: "--cui-sidebar-menu-button-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-popup-item)",
      },
      {
        name: "--cui-sidebar-group-label-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--sidebar-foreground) l c h / 0.7)",
      },
      {
        name: "--cui-sidebar-menu-button-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--sidebar-foreground)",
      },
      {
        name: "--cui-sidebar-menu-button-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-sidebar-menu-button-hover-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-sidebar-menu-button-hover-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "0 0 transparent",
      },
      {
        name: "--cui-sidebar-menu-button-active-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--active-fill)",
      },
      {
        name: "--cui-sidebar-menu-button-active-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-sidebar-menu-button-active-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "0 0 transparent",
      },
      {
        name: "--cui-sidebar-menu-button-track-active-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-sidebar-menu-button-height",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--control-h-md)",
      },
      {
        name: "--cui-sidebar-menu-button-padding-block",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "0px",
      },
      {
        name: "--cui-sidebar-menu-button-padding-inline",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--sidebar-width-icon) / 2 - var(--spacing) * 4)",
      },
      {
        name: "--cui-sidebar-menu-button-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-body)",
      },
      {
        name: "--cui-sidebar-menu-button-font-weight",
        syntax: "<number> | normal | bold | bolder | lighter",
        initialValue: "400",
        defaultValue: "var(--font-weight-normal)",
      },
      {
        name: "--cui-sidebar-menu-button-active-font-weight",
        syntax: "<number> | normal | bold | bolder | lighter",
        initialValue: "400",
        defaultValue: "var(--font-weight-medium)",
      },
      {
        name: "--cui-sidebar-group-label-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-caption)",
      },
      {
        name: "--cui-sidebar-group-label-font-weight",
        syntax: "<number> | normal | bold | bolder | lighter",
        initialValue: "400",
        defaultValue: "var(--font-weight-medium)",
      },
      {
        name: "--cui-sidebar-group-label-letter-spacing",
        syntax: "<length> | normal",
        initialValue: "0px",
        defaultValue: "0em",
      },
      {
        name: "--cui-sidebar-group-label-text-transform",
        syntax: "none | uppercase | lowercase | capitalize",
        initialValue: "none",
        defaultValue: "none",
      },
      {
        name: "--cui-sidebar-group-label-padding",
        syntax: "<length-percentage>+",
        initialValue: "0px",
        defaultValue: "0px var(--cui-sidebar-menu-button-padding-inline)",
      },
    ],
    skeleton: [
      {
        name: "--cui-skeleton-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-control)",
      },
      {
        name: "--cui-skeleton-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--foreground) l c h / 0.1)",
      },
      {
        name: "--cui-skeleton-background-image",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
      {
        name: "--cui-skeleton-highlight-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--foreground) l c h / 0.06)",
      },
      {
        name: "--cui-skeleton-animation-duration",
        syntax: "<time>",
        initialValue: "0s",
        defaultValue: "calc(var(--duration-slow) * 5)",
      },
      {
        name: "--cui-skeleton-easing",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--ease-standard)",
      },
      {
        name: "--cui-skeleton-pulse-opacity",
        syntax: "<number>",
        initialValue: "1",
        defaultValue: "0.5",
      },
    ],
    "source-badge": [
      {
        name: "--cui-source-badge-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--background)",
      },
      {
        name: "--cui-source-badge-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-source-badge-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-source-badge-hover-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-source-badge-favicon-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted)",
      },
      {
        name: "--cui-source-badge-favicon-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-sm)",
      },
    ],
    spinner: [
      {
        name: "--cui-spinner-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 4)",
      },
      {
        name: "--cui-spinner-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-spinner-animation-duration",
        syntax: "<time>",
        initialValue: "0s",
        defaultValue: "var(--duration-loop)",
      },
    ],
    stepper: [
      {
        name: "--cui-stepper-indicator-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "9999px",
      },
      {
        name: "--cui-stepper-indicator-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--background)",
      },
      {
        name: "--cui-stepper-indicator-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-stepper-indicator-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-stepper-indicator-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-stepper-separator-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-stepper-title-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-stepper-indicator-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--control-h-sm)",
      },
      {
        name: "--cui-stepper-indicator-current-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "2px",
      },
      {
        name: "--cui-stepper-title-current-font-weight",
        syntax: "<number> | normal | bold | bolder | lighter",
        initialValue: "400",
        defaultValue: "var(--font-weight-semibold)",
      },
      {
        name: "--cui-stepper-indicator-current-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary)",
      },
      {
        name: "--cui-stepper-indicator-complete-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary)",
      },
      {
        name: "--cui-stepper-indicator-complete-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary-foreground)",
      },
      {
        name: "--cui-stepper-separator-complete-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--cui-stepper-indicator-complete-background)",
      },
      {
        name: "--cui-stepper-separator-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "1px",
      },
    ],
    swap: [
      {
        name: "--cui-swap-animation-duration",
        syntax: "<time>",
        initialValue: "0s",
        defaultValue: "var(--duration-slow)",
      },
      {
        name: "--cui-swap-easing",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--ease-emphasized)",
      },
      {
        name: "--cui-swap-label-inset",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "60%",
      },
      {
        name: "--cui-swap-icon-scale",
        syntax: "<number>",
        initialValue: "1",
        defaultValue: "0.5",
      },
    ],
    switch: [
      {
        name: "--cui-switch-thumb-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-sm)",
      },
      {
        name: "--cui-switch-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "9999px",
      },
      {
        name: "--cui-switch-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "0 0 transparent",
      },
      {
        name: "--cui-switch-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--foreground) l c h / 0.14)",
      },
      {
        name: "--cui-switch-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--control-boundary)",
      },
      {
        name: "--cui-switch-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-switch-checked-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-switch-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--foreground) l c h / 0.2)",
      },
      {
        name: "--cui-switch-checked-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary)",
      },
      {
        name: "--cui-switch-checked-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "color-mix(in oklch, var(--primary) 90%, var(--foreground))",
      },
      {
        name: "--cui-switch-thumb-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "9999px",
      },
      {
        name: "--cui-switch-thumb-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--background)",
      },
      {
        name: "--cui-switch-inline-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 9)",
      },
      {
        name: "--cui-switch-height",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 5)",
      },
      {
        name: "--cui-switch-padding",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 0.5)",
      },
      {
        name: "--cui-switch-thumb-inline-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 4)",
      },
      {
        name: "--cui-switch-thumb-press-inline-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--cui-switch-thumb-inline-size) * 1.25)",
      },
      {
        name: "--cui-switch-thumb-press-scale",
        syntax: "<number>+",
        initialValue: "1",
        defaultValue: "1",
      },
      {
        name: "--cui-switch-press-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "color-mix(in oklch, var(--cui-switch-background), var(--foreground) 12.8%)",
      },
      {
        name: "--cui-switch-checked-press-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "color-mix(in oklch, var(--cui-switch-checked-background) 80%, var(--foreground))",
      },
      {
        name: "--cui-switch-thumb-backdrop-filter",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
    ],
    table: [
      {
        name: "--cui-table-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-table-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-table-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-table-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-table-cell-padding",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 2)",
      },
      {
        name: "--cui-table-head-height",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--control-h-lg)",
      },
      {
        name: "--cui-table-row-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--foreground) l c h / 0.03)",
      },
      {
        name: "--cui-table-row-selected-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--foreground) l c h / 0.05)",
      },
      {
        name: "--cui-table-header-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-table-footer-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--foreground) l c h / 0.03)",
      },
      {
        name: "--cui-table-header-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-table-header-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
      {
        name: "--cui-table-header-sticky-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--background)",
      },
      {
        name: "--cui-table-header-sticky-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "inset 0 calc(var(--cui-table-border-width) * -1) 0 var(--cui-table-border-color)",
      },
    ],
    "table-of-contents": [
      {
        name: "--cui-table-of-contents-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card)",
      },
      {
        name: "--cui-table-of-contents-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-table-of-contents-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-table-of-contents-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-panel)",
      },
      {
        name: "--cui-table-of-contents-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-sm)",
      },
      {
        name: "--cui-table-of-contents-backdrop-filter",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
      {
        name: "--cui-table-of-contents-padding",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 4)",
      },
      {
        name: "--cui-table-of-contents-label-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-table-of-contents-label-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-caption)",
      },
      {
        name: "--cui-table-of-contents-label-font-weight",
        syntax: "<number> | normal | bold | bolder | lighter",
        initialValue: "400",
        defaultValue: "var(--font-weight-medium)",
      },
      {
        name: "--cui-table-of-contents-label-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3)",
      },
      {
        name: "--cui-table-of-contents-item-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-table-of-contents-item-hover-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-table-of-contents-item-active-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary-text)",
      },
      {
        name: "--cui-table-of-contents-item-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-body)",
      },
      {
        name: "--cui-table-of-contents-item-line-height",
        syntax: "<number> | <length-percentage> | normal",
        initialValue: "1.5",
        defaultValue: "var(--leading-normal)",
      },
      {
        name: "--cui-table-of-contents-item-font-weight",
        syntax: "<number> | normal | bold | bolder | lighter",
        initialValue: "400",
        defaultValue: "var(--font-weight-normal)",
      },
      {
        name: "--cui-table-of-contents-item-root-font-weight",
        syntax: "<number> | normal | bold | bolder | lighter",
        initialValue: "400",
        defaultValue: "var(--font-weight-medium)",
      },
      {
        name: "--cui-table-of-contents-item-padding-block",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 1.5)",
      },
      {
        name: "--cui-table-of-contents-item-padding-inline",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3)",
      },
      {
        name: "--cui-table-of-contents-item-indent-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 2)",
      },
      {
        name: "--cui-table-of-contents-rail-stroke",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-table-of-contents-rail-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "1px",
      },
      {
        name: "--cui-table-of-contents-trail-stroke",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary-text)",
      },
      {
        name: "--cui-table-of-contents-trail-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "2px",
      },
      {
        name: "--cui-table-of-contents-indicator-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--cui-table-of-contents-trail-stroke)",
      },
      {
        name: "--cui-table-of-contents-scroll-inset",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 20)",
      },
    ],
    tabs: [
      {
        name: "--cui-tabs-list-backdrop-filter",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
      {
        name: "--cui-tabs-indicator-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-sm)",
      },
      {
        name: "--cui-tabs-list-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "inset 0 0 0 var(--control-rim-width) var(--control-rim), var(--shadow-inset)",
      },
      {
        name: "--cui-tabs-indicator-background-image",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
      {
        name: "--cui-tabs-surface-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--background)",
      },
      {
        name: "--cui-tabs-surface-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-panel)",
      },
      {
        name: "--cui-tabs-trigger-padding-inline",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3.5)",
      },
      {
        name: "--cui-tabs-trigger-padding-inline-start",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--cui-tabs-trigger-padding-inline)",
      },
      {
        name: "--cui-tabs-trigger-padding-inline-end",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--cui-tabs-trigger-padding-inline)",
      },
      {
        name: "--cui-tabs-trigger-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-control)",
      },
      {
        name: "--cui-tabs-trigger-height",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--control-h-sm)",
      },
      {
        name: "--cui-tabs-list-padding",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 1)",
      },
      {
        name: "--cui-tabs-list-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue:
          "var(\n      --nest-radius,\n      calc(var(--cui-tabs-trigger-radius) + clamp(0px, calc(var(--cui-tabs-trigger-radius) * 1000), var(--cui-tabs-list-padding)))\n    )",
      },
      {
        name: "--cui-tabs-list-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-tabs-indicator-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--background)",
      },
      {
        name: "--cui-tabs-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-tabs-xs-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-caption)",
      },
      {
        name: "--cui-tabs-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-label)",
      },
      {
        name: "--cui-tabs-font-weight",
        syntax: "<number> | normal | bold | bolder | lighter",
        initialValue: "400",
        defaultValue: "var(--font-weight-medium)",
      },
      {
        name: "--cui-tabs-browser-list-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-tabs-browser-list-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "inset 0 calc(-1 * var(--cui-tabs-border-width)) 0 var(--cui-tabs-border-color)",
      },
      {
        name: "--cui-tabs-browser-active-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-tabs-active-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-tabs-hover-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-tabs-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-tabs-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-tabs-scroll-fade-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 6)",
      },
    ],
    "task-list": [
      {
        name: "--cui-task-list-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "min(var(--radius-field), var(--radius-panel))",
      },
      {
        name: "--cui-task-list-ring-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--foreground) l c h / 0.04)",
      },
      {
        name: "--cui-task-list-items-padding",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 2)",
      },
      {
        name: "--cui-task-list-item-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue:
          "max(\n      var(--radius-sm),\n      min(var(--radius-popup-item-fit), calc(var(--cui-task-list-radius) - var(--cui-task-list-items-padding)))\n    )",
      },
      {
        name: "--cui-task-list-trigger-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-task-list-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--card) l c h / 0.9)",
      },
      {
        name: "--cui-task-list-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-task-list-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-task-list-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-task-list-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-md)",
      },
      {
        name: "--cui-task-list-item-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-task-list-item-pending-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-task-list-indicator-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-task-list-indicator-active-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary-text)",
      },
    ],
    "theme-toggle": [
      {
        name: "--cui-theme-toggle-height",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--control-h-xs)",
      },
      {
        name: "--cui-theme-toggle-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-control)",
      },
      {
        name: "--cui-theme-toggle-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-theme-toggle-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-theme-toggle-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-inset)",
      },
      {
        name: "--cui-theme-toggle-indicator-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--background)",
      },
      {
        name: "--cui-theme-toggle-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-theme-toggle-selected-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-theme-toggle-indicator-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-sm)",
      },
    ],
    "thinking-level": [
      {
        name: "--cui-thinking-level-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--nest-radius, 9999px)",
      },
      {
        name: "--cui-thinking-level-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-thinking-level-track-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted)",
      },
      {
        name: "--cui-thinking-level-pill-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card)",
      },
      {
        name: "--cui-thinking-level-pill-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
    ],
    "thread-rail": [
      {
        name: "--cui-thread-rail-item-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "9999px",
      },
      {
        name: "--cui-thread-rail-item-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-thread-rail-line-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "9999px",
      },
      {
        name: "--cui-thread-rail-line-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--foreground) l c h / 0.2)",
      },
      {
        name: "--cui-thread-rail-line-in-view-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--foreground) l c h / 0.6)",
      },
      {
        name: "--cui-thread-rail-line-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-thread-rail-popover-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-popover)",
      },
      {
        name: "--cui-thread-rail-popover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--popover)",
      },
      {
        name: "--cui-thread-rail-popover-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-thread-rail-popover-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-thread-rail-popover-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-pop)",
      },
      {
        name: "--cui-thread-rail-popover-backdrop-blur",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--backdrop-blur-popover)",
      },
    ],
    timeline: [
      {
        name: "--cui-timeline-indicator-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--background)",
      },
      {
        name: "--cui-timeline-indicator-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-timeline-indicator-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 4)",
      },
      {
        name: "--cui-timeline-running-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary-text)",
      },
      {
        name: "--cui-timeline-waiting-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--warning-text)",
      },
      {
        name: "--cui-timeline-success-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-timeline-error-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--destructive-text)",
      },
      {
        name: "--cui-timeline-separator-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-timeline-title-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-timeline-title-font-weight",
        syntax: "<number> | normal | bold | bolder | lighter",
        initialValue: "400",
        defaultValue: "var(--font-weight-medium)",
      },
      {
        name: "--cui-timeline-item-padding-block",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 5)",
      },
      {
        name: "--cui-timeline-separator-inline-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "1px",
      },
    ],
    "tool-approval": [
      {
        name: "--cui-tool-approval-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card)",
      },
      {
        name: "--cui-tool-approval-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card-foreground)",
      },
      {
        name: "--cui-tool-approval-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-tool-approval-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-tool-approval-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-panel)",
      },
      {
        name: "--cui-tool-approval-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-sm)",
      },
      {
        name: "--cui-tool-approval-padding",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "0px",
      },
      {
        name: "--cui-tool-approval-body-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-tool-approval-body-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-tool-approval-body-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "0px",
      },
      {
        name: "--cui-tool-approval-body-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "max(0px, calc(var(--_tool-approval-corner) - var(--cui-tool-approval-padding)))",
      },
      {
        name: "--cui-tool-approval-body-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "0 0 transparent",
      },
      {
        name: "--cui-tool-approval-body-padding",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3)",
      },
      {
        name: "--cui-tool-approval-body-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3)",
      },
      {
        name: "--cui-tool-approval-footer-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-tool-approval-footer-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-tool-approval-footer-padding",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 2.5)",
      },
      {
        name: "--cui-tool-approval-footer-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 2)",
      },
      {
        name: "--cui-tool-approval-preview-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-tool-approval-preview-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-tool-approval-preview-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "0px",
      },
      {
        name: "--cui-tool-approval-preview-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "max(0px, calc(var(--cui-tool-approval-body-radius) - var(--cui-tool-approval-body-padding)))",
      },
      {
        name: "--cui-tool-approval-preview-padding",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "0px",
      },
      {
        name: "--cui-tool-approval-preview-gap",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 1.5)",
      },
      {
        name: "--cui-tool-approval-label-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-tool-approval-description-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-tool-approval-status-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
    ],
    toolbar: [
      {
        name: "--cui-toolbar-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue:
          "calc(\n      min(var(--cui-toolbar-item-radius), calc(var(--control-h-sm) / 2)) +\n      clamp(\n        0px,\n        calc(min(var(--cui-toolbar-item-radius), calc(var(--control-h-sm) / 2)) * 1000),\n        calc(var(--cui-toolbar-padding) + var(--cui-toolbar-border-width))\n      )\n    )",
      },
      {
        name: "--cui-toolbar-padding",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 1)",
      },
      {
        name: "--cui-toolbar-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--control-fill)",
      },
      {
        name: "--cui-toolbar-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-toolbar-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-toolbar-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-toolbar-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-sm)",
      },
      {
        name: "--cui-toolbar-item-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "min(var(--radius-sm), calc(var(--control-h-sm) / 2))",
      },
      {
        name: "--cui-toolbar-item-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-toolbar-item-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "none",
      },
      {
        name: "--cui-toolbar-item-icon-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 4)",
      },
      {
        name: "--cui-toolbar-item-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-toolbar-item-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-toolbar-item-hover-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-toolbar-item-active-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--active-fill)",
      },
      {
        name: "--cui-toolbar-item-active-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-toolbar-separator-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
    ],
    "track-highlight": [
      {
        name: "--cui-track-highlight-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-popup-item)",
      },
      {
        name: "--cui-track-highlight-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--card)",
      },
      {
        name: "--cui-track-highlight-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-track-highlight-ring-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "oklch(from var(--foreground) l c h / 0.05)",
      },
      {
        name: "--cui-track-highlight-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-sm)",
      },
      {
        name: "--cui-track-highlight-transition-duration",
        syntax: "<time>",
        initialValue: "0s",
        defaultValue: "var(--duration-fast)",
      },
    ],
    "transcript-divider": [
      {
        name: "--cui-transcript-divider-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-transcript-divider-line-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--border)",
      },
      {
        name: "--cui-transcript-divider-danger-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--destructive-text)",
      },
      {
        name: "--cui-transcript-divider-success-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--success-text)",
      },
      {
        name: "--cui-transcript-divider-warning-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--warning-text)",
      },
    ],
    tree: [
      {
        name: "--cui-tree-item-trigger-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-popup-item)",
      },
      {
        name: "--cui-tree-item-trigger-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-tree-item-trigger-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-tree-item-trigger-hover-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-tree-item-trigger-selected-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--active-fill)",
      },
      {
        name: "--cui-tree-item-trigger-selected-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--foreground)",
      },
      {
        name: "--cui-tree-item-trigger-font-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--text-body)",
      },
      {
        name: "--cui-tree-item-trigger-selected-font-weight",
        syntax: "<number> | normal | bold | bolder | lighter",
        initialValue: "400",
        defaultValue: "var(--font-weight-normal)",
      },
      {
        name: "--cui-tree-indent-inset",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "1.25rem",
      },
      {
        name: "--cui-tree-item-trigger-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-tree-guide-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-tree-guide-inline-size",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "1px",
      },
    ],
    "user-ask": [
      {
        name: "--cui-user-ask-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-popover)",
      },
      {
        name: "--cui-user-ask-padding",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "calc(var(--spacing) * 3)",
      },
      {
        name: "--cui-user-ask-backdrop-filter",
        syntax: "*",
        initialValue: "",
        defaultValue: "blur(var(--backdrop-blur-popover))",
      },
      {
        name: "--cui-user-ask-indicator-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "9999px",
      },
      {
        name: "--cui-user-ask-indicator-multiple-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue: "var(--radius-sm)",
      },
      {
        name: "--cui-user-ask-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--popover)",
      },
      {
        name: "--cui-user-ask-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--popover-foreground)",
      },
      {
        name: "--cui-user-ask-border-color",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--control-rim)",
      },
      {
        name: "--cui-user-ask-border-width",
        syntax: "<length>",
        initialValue: "0px",
        defaultValue: "var(--control-rim-width)",
      },
      {
        name: "--cui-user-ask-shadow",
        syntax: "*",
        initialValue: "",
        defaultValue: "var(--shadow-pop)",
      },
      {
        name: "--cui-user-ask-option-radius",
        syntax: "<length-percentage>",
        initialValue: "0px",
        defaultValue:
          "max(\n      var(--radius-sm),\n      min(var(--radius-popup-item-fit), calc(var(--cui-user-ask-radius) - var(--cui-user-ask-padding)))\n    )",
      },
      {
        name: "--cui-user-ask-option-hover-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--hover-fill)",
      },
      {
        name: "--cui-user-ask-option-selected-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--active-fill)",
      },
      {
        name: "--cui-user-ask-indicator-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted)",
      },
      {
        name: "--cui-user-ask-indicator-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--muted-foreground)",
      },
      {
        name: "--cui-user-ask-indicator-selected-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary)",
      },
      {
        name: "--cui-user-ask-indicator-selected-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--primary-foreground)",
      },
      {
        name: "--cui-user-ask-input-background",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "transparent",
      },
      {
        name: "--cui-user-ask-input-foreground",
        syntax: "<color>",
        initialValue: "transparent",
        defaultValue: "var(--cui-user-ask-foreground)",
      },
    ],
  },
  adornments: {
    button: {
      layer: {
        context: {
          tone: "ControlTone",
          variant: "ButtonVariant",
        },
      },
    },
    "chat-composer": {
      "send-layer": {
        context: {
          sendCount: "number",
        },
      },
    },
    "chat-layout": {
      titlebar: {
        context: {},
      },
    },
    dialog: {
      titlebar: {
        context: {},
      },
    },
  },
  semanticFamilies: {
    popup: {
      backdrop: [
        {
          scope: "alert-dialog",
          part: "backdrop",
        },
        {
          scope: "dialog",
          part: "backdrop",
        },
        {
          scope: "drawer",
          part: "backdrop",
        },
        {
          scope: "sheet",
          part: "backdrop",
        },
      ],
      bar: [
        {
          scope: "menubar",
          part: "root",
        },
      ],
      item: [
        {
          scope: "autocomplete",
          part: "item",
        },
        {
          scope: "combobox",
          part: "item",
        },
        {
          scope: "command",
          part: "item",
        },
        {
          scope: "context-menu",
          part: "checkbox-item",
        },
        {
          scope: "context-menu",
          part: "item",
        },
        {
          scope: "context-menu",
          part: "radio-item",
        },
        {
          scope: "context-menu",
          part: "sub-trigger",
        },
        {
          scope: "dropdown-menu",
          part: "checkbox-item",
        },
        {
          scope: "dropdown-menu",
          part: "item",
        },
        {
          scope: "dropdown-menu",
          part: "radio-item",
        },
        {
          scope: "dropdown-menu",
          part: "sub-trigger",
        },
        {
          scope: "menubar",
          part: "checkbox-item",
        },
        {
          scope: "menubar",
          part: "item",
        },
        {
          scope: "menubar",
          part: "radio-item",
        },
        {
          scope: "menubar",
          part: "sub-trigger",
        },
        {
          scope: "select",
          part: "item",
        },
        {
          scope: "trigger-menu",
          part: "item",
        },
      ],
      label: [
        {
          scope: "autocomplete",
          part: "group-label",
        },
        {
          scope: "combobox",
          part: "group-label",
        },
        {
          scope: "context-menu",
          part: "label",
        },
        {
          scope: "dropdown-menu",
          part: "label",
        },
        {
          scope: "menubar",
          part: "label",
        },
        {
          scope: "select",
          part: "group-label",
        },
        {
          scope: "trigger-menu",
          part: "group-label",
        },
      ],
      "list-content": [
        {
          scope: "autocomplete",
          part: "list",
        },
        {
          scope: "combobox",
          part: "list",
        },
        {
          scope: "trigger-menu",
          part: "list",
        },
      ],
      "list-surface": [
        {
          scope: "autocomplete",
          part: "content",
        },
        {
          scope: "combobox",
          part: "content",
        },
        {
          scope: "context-menu",
          part: "content",
        },
        {
          scope: "context-menu",
          part: "sub-content",
        },
        {
          scope: "dropdown-menu",
          part: "content",
        },
        {
          scope: "menubar",
          part: "content",
        },
        {
          scope: "menubar",
          part: "sub-content",
        },
        {
          scope: "select",
          part: "content",
        },
        {
          scope: "trigger-menu",
          part: "root",
        },
      ],
      "navigation-link": [
        {
          scope: "navigation-menu",
          part: "link",
        },
      ],
      separator: [
        {
          scope: "command",
          part: "separator",
        },
        {
          scope: "context-menu",
          part: "separator",
        },
        {
          scope: "dropdown-menu",
          part: "separator",
        },
        {
          scope: "menubar",
          part: "separator",
        },
        {
          scope: "select",
          part: "separator",
        },
      ],
      shortcut: [
        {
          scope: "command",
          part: "shortcut",
        },
        {
          scope: "context-menu",
          part: "shortcut",
        },
        {
          scope: "dropdown-menu",
          part: "shortcut",
        },
        {
          scope: "menubar",
          part: "shortcut",
        },
      ],
      surface: [
        {
          scope: "alert-dialog",
          part: "content",
        },
        {
          scope: "chat-message",
          part: "actions-surface",
        },
        {
          scope: "color-picker",
          part: "content",
        },
        {
          scope: "color-picker",
          part: "panel",
        },
        {
          scope: "command",
          part: "root",
        },
        {
          scope: "dialog",
          part: "content",
        },
        {
          scope: "drawer",
          part: "content",
        },
        {
          scope: "hover-card",
          part: "content",
        },
        {
          scope: "navigation-menu",
          part: "viewport",
        },
        {
          scope: "popover",
          part: "content",
        },
        {
          scope: "resizable",
          part: "surface",
        },
        {
          scope: "rich-tooltip",
          part: "content",
        },
        {
          scope: "sheet",
          part: "content",
        },
        {
          scope: "toast",
          part: "root",
        },
        {
          scope: "toolbar",
          part: "surface",
        },
        {
          scope: "tooltip",
          part: "content",
        },
      ],
    },
    controls: [
      {
        scope: "autocomplete",
        part: "input",
      },
      {
        scope: "button",
        part: "root",
      },
      {
        scope: "code-diff",
        part: "expand-button",
      },
      {
        scope: "combobox",
        part: "input",
      },
      {
        scope: "command",
        part: "input-wrapper",
      },
      {
        scope: "dropdown-menu",
        part: "trigger",
      },
      {
        scope: "field",
        part: "control",
      },
      {
        scope: "input-group",
        part: "root",
      },
      {
        scope: "input-otp",
        part: "slot",
      },
      {
        scope: "input",
        part: "root",
      },
      {
        scope: "menubar",
        part: "trigger",
      },
      {
        scope: "native-select",
        part: "root",
      },
      {
        scope: "navigation-menu",
        part: "list-link",
      },
      {
        scope: "navigation-menu",
        part: "trigger",
      },
      {
        scope: "number-field",
        part: "group",
      },
      {
        scope: "pagination",
        part: "link",
      },
      {
        scope: "select",
        part: "trigger",
      },
      {
        scope: "textarea",
        part: "root",
      },
      {
        scope: "theme-toggle",
        part: "option",
      },
      {
        scope: "toggle",
        part: "root",
      },
      {
        scope: "toolbar",
        part: "button",
      },
      {
        scope: "toolbar",
        part: "input",
      },
      {
        scope: "toolbar",
        part: "link",
      },
    ],
    surfaces: {
      floating: [
        {
          scope: "autocomplete",
          part: "content",
        },
        {
          scope: "chat-message",
          part: "actions-surface",
        },
        {
          scope: "color-picker",
          part: "content",
        },
        {
          scope: "color-picker",
          part: "panel",
        },
        {
          scope: "combobox",
          part: "content",
        },
        {
          scope: "context-menu",
          part: "content",
        },
        {
          scope: "context-menu",
          part: "sub-content",
        },
        {
          scope: "dropdown-menu",
          part: "content",
        },
        {
          scope: "hover-card",
          part: "content",
        },
        {
          scope: "menubar",
          part: "content",
        },
        {
          scope: "menubar",
          part: "sub-content",
        },
        {
          scope: "navigation-menu",
          part: "viewport",
        },
        {
          scope: "popover",
          part: "content",
        },
        {
          scope: "resizable",
          part: "surface",
        },
        {
          scope: "rich-tooltip",
          part: "content",
        },
        {
          scope: "select",
          part: "content",
        },
        {
          scope: "thread-rail",
          part: "popover",
        },
        {
          scope: "toast",
          part: "root",
        },
        {
          scope: "toolbar",
          part: "surface",
        },
        {
          scope: "trigger-menu",
          part: "root",
        },
      ],
      modal: [
        {
          scope: "alert-dialog",
          part: "content",
        },
        {
          scope: "dialog",
          part: "content",
        },
        {
          scope: "drawer",
          part: "content",
        },
        {
          scope: "sheet",
          part: "content",
        },
      ],
      panel: [
        {
          scope: "alert",
          part: "root",
        },
        {
          scope: "card",
          part: "root",
        },
        {
          scope: "chat-composer-attachment",
          part: "root",
        },
        {
          scope: "chat-composer",
          part: "shell",
        },
        {
          scope: "chat-layout",
          part: "root",
        },
        {
          scope: "code-diff",
          part: "root",
        },
        {
          scope: "code",
          part: "root",
        },
        {
          scope: "command",
          part: "root",
        },
        {
          scope: "dockable-panel",
          part: "drop-zone",
        },
        {
          scope: "dockable-panel",
          part: "root",
        },
        {
          scope: "inline-attachment",
          part: "root",
        },
        {
          scope: "markdown-block",
          part: "root",
        },
        {
          scope: "morphing-panel",
          part: "root",
        },
        {
          scope: "resizable",
          part: "panel-group",
        },
        {
          scope: "sidebar-layout",
          part: "content",
        },
        {
          scope: "sidebar",
          part: "root",
        },
        {
          scope: "tabs",
          part: "surface",
        },
        {
          scope: "task-list",
          part: "root",
        },
        {
          scope: "user-ask",
          part: "root",
        },
      ],
    },
  },
  externalStateAttributes: [
    "aria-selected",
    "data-activation-direction",
    "data-active",
    "data-align",
    "data-anchor-hidden",
    "data-behind",
    "data-checked",
    "data-closed",
    "data-complete",
    "data-dirty",
    "data-disabled",
    "data-dragging",
    "data-drop-target",
    "data-empty",
    "data-ending-style",
    "data-error",
    "data-expanded",
    "data-filled",
    "data-focusable",
    "data-focused",
    "data-has-overflow-x",
    "data-has-overflow-y",
    "data-has-submenu-open",
    "data-hidden",
    "data-highlighted",
    "data-hovering",
    "data-indeterminate",
    "data-index",
    "data-instant",
    "data-invalid",
    "data-limited",
    "data-list-empty",
    "data-loading",
    "data-modal",
    "data-multiple",
    "data-nested",
    "data-nested-dialog-open",
    "data-nested-drawer-open",
    "data-nested-drawer-swiping",
    "data-open",
    "data-orientation",
    "data-overflow-x-end",
    "data-overflow-x-start",
    "data-overflow-y-end",
    "data-overflow-y-start",
    "data-panel-open",
    "data-placeholder",
    "data-popup-open",
    "data-popup-side",
    "data-pressed",
    "data-progressing",
    "data-readonly",
    "data-required",
    "data-scrolling",
    "data-scrubbing",
    "data-selected",
    "data-side",
    "data-starting-style",
    "data-swipe-direction",
    "data-swipe-dismiss",
    "data-swiping",
    "data-touched",
    "data-type",
    "data-uncentered",
    "data-unchecked",
    "data-valid",
    "data-visible",
  ],
};
