"use client";

import { type Editor, NodeView, type NodeViewRendererProps } from "@tiptap/core";
import { TaskItem } from "@tiptap/extension-list";
import { closeHistory } from "@tiptap/pm/history";
import { DOMSerializer, type Node as ProseMirrorNode } from "@tiptap/pm/model";
import { ReactRenderer } from "@tiptap/react";
import { Checkbox } from "@/components/control-ui/ui/checkbox";
import { useMarkdownTaskSettings } from "../context";
import { renderListItem } from "./lists";

function TaskCheckbox({ editor, node, getPos }: Pick<NodeViewRendererProps, "editor" | "node" | "getPos">) {
  const { disabled, readOnly, taskItem } = useMarkdownTaskSettings();
  return (
    <Checkbox
      checked={Boolean(node.attrs.checked)}
      disabled={disabled}
      readOnly={readOnly}
      aria-label={node.firstChild?.textContent || taskItem}
      onCheckedChange={(checked) => {
        const position = getPos();
        if (!editor.isEditable || position === undefined) return;
        editor.view.dispatch(closeHistory(editor.state.tr).setNodeMarkup(position, undefined, { ...node.attrs, checked }));
      }}
    />
  );
}

/** React draws the checkbox alone. TipTap's React node view moves the text into place after each render, and in a deep list every move lays out all tasks below it. */
class TaskItemView extends NodeView<typeof TaskCheckbox, Editor> {
  private readonly checkbox = new ReactRenderer(this.component, {
    editor: this.editor,
    as: "span",
    props: { editor: this.editor, node: this.node, getPos: this.getPos },
  });
  private readonly row = DOMSerializer.renderSpec(document, [
    "div",
    {
      "data-control-ui": "markdown-editor",
      "data-control-family": "markdown-editor",
      "data-slot": "task-item",
      class: "cui-markdown-editor",
    },
    this.checkbox.element,
    [
      "div",
      {
        "data-control-ui": "markdown-editor",
        "data-control-family": "markdown-editor",
        "data-slot": "task-content",
        class: "cui-markdown-editor",
      },
      0,
    ],
  ]);
  private readonly item = document.createElement("li");

  constructor(props: NodeViewRendererProps) {
    super(TaskCheckbox, props);
    this.checkbox.updateAttributes({
      "data-control-ui": "markdown-editor",
      "data-control-family": "markdown-editor",
      "data-slot": "task-checkbox",
      class: "cui-markdown-editor",
      contenteditable: "false",
    });
    this.item.dataset.type = "taskItem";
    this.item.append(this.row.dom);
    this.showState();
  }

  override get dom() {
    return this.item;
  }

  override get contentDOM() {
    return this.row.contentDOM ?? null;
  }

  update(node: ProseMirrorNode) {
    if (node.type !== this.node.type) return false;
    this.node = node;
    this.showState();
    this.checkbox.updateProps({ node });
    return true;
  }

  selectNode() {
    this.item.classList.add("ProseMirror-selectednode");
  }

  deselectNode() {
    this.item.classList.remove("ProseMirror-selectednode");
  }

  destroy() {
    this.checkbox.destroy();
  }

  private showState() {
    this.item.dataset.checked = String(this.node.attrs.checked);
  }
}

export const MarkdownTaskItem = TaskItem.extend({
  renderMarkdown(node, helpers, context) {
    return this.parent ? renderListItem(this.parent, node, helpers, context) : "";
  },
  addNodeView: () => (props) => new TaskItemView(props),
});
