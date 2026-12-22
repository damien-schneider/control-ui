import type { NodeSpec, Node as ProseMirrorNode, Schema } from "prosemirror-model";
import type { Command, Plugin } from "prosemirror-state";
import type { EditorView } from "prosemirror-view";
import type { AriaAttributes, ComponentProps, CSSProperties, ReactNode } from "react";

import type { ChatComposerSubmitPayload } from "@/components/control-ui/hooks/use-chat-composer";
import type { ChatComposerKnobStyle } from "@/components/control-ui/knob-contracts/chat-composer-knobs";

// stable for editor's lifetime, so extension never closes over stale view
export type ChatComposerEditorApi = {
  getView: () => EditorView | null;
  subscribe: (listener: () => void) => () => void;
  registerKeyHandler: (handler: (event: KeyboardEvent) => boolean) => () => void;
  /** Merges extra ARIA onto the editable host (e.g. combobox state while a trigger menu is open). */
  setHostAria: (attributes: Readonly<Record<string, string>>) => void;
};

export type ChatComposerEditorOverlayProps = { editor: ChatComposerEditorApi };

// every field optional — mentions are one extension among possible others
export type ChatComposerEditorExtension = {
  // doubles as overlay's React key, so it must be stable and unique
  name: string;
  nodes?: Record<string, NodeSpec>;
  plugins?: (schema: Schema, editor: ChatComposerEditorApi) => Plugin[];
  keymap?: (schema: Schema) => Record<string, Command>;
  submitPayload?: (doc: ProseMirrorNode) => Partial<ChatComposerSubmitPayload>;
  Overlay?: (props: ChatComposerEditorOverlayProps) => ReactNode;
};

/** The `aria-*` props name and describe the editable textbox; every other prop reaches the element around it. */
export type ChatComposerEditorProps = Omit<ComponentProps<"div">, "children" | "defaultValue" | "style" | keyof AriaAttributes> &
  Pick<AriaAttributes, "aria-label" | "aria-labelledby" | "aria-describedby" | "aria-invalid"> & {
    style?: CSSProperties & ChatComposerKnobStyle;
    placeholder?: string;
    /** Read once, when the editor mounts. A trigger whose items change later takes them from a function. */
    extensions?: readonly ChatComposerEditorExtension[];
  };
