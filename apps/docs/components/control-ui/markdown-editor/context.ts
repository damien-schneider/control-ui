import { createContext, useContext, useSyncExternalStore } from "react";
import type { MarkdownEditorEngine, MarkdownEditorSnapshot } from "./engine";
import type { MarkdownImageUpload } from "./uploads";
import type { MarkdownUrlPolicy } from "./url-policy";

export type MarkdownEditorLabels = {
  toolbar: string;
  selectionToolbar: string;
  bold: string;
  italic: string;
  strikethrough: string;
  inlineCode: string;
  bulletList: string;
  orderedList: string;
  taskList: string;
  quote: string;
  codeBlock: string;
  divider: string;
  undo: string;
  redo: string;
  source: string;
  sourceRequired: string;
  textStyle: (current: string) => string;
  text: string;
  paragraph: string;
  heading: (level: number) => string;
  headingShort: (level: number) => string;
  link: string;
  linkUrl: string;
  linkUrlPlaceholder: string;
  linkInvalid: string;
  applyLink: string;
  removeLink: string;
  image: string;
  imageUrl: string;
  imageUrlPlaceholder: string;
  imageInvalid: string;
  imageDescription: string;
  uploadImages: string;
  uploads: string;
  removeUpload: (fileName: string) => string;
  retryUpload: string;
  uploadFailed: string;
  uploadUrlRefused: string;
  pendingUpload: (fileName: string) => string;
  uploadRejected: (maxMegabytes: number) => string;
  commands: string;
  mentions: string;
  noCommands: string;
  noMentions: string;
  suggestionCount: (count: number, listLabel: string) => string;
  dragHandle: string;
  dragHandleDescription: string;
  dragHandleHint: string;
  blockMoved: (direction: "up" | "down") => string;
  taskItem: string;
  table: string;
  rowActions: string;
  columnActions: string;
  tableGripDescription: string;
  insertRowAbove: string;
  insertRowBelow: string;
  insertColumnLeft: string;
  insertColumnRight: string;
  moveRowUp: string;
  moveRowDown: string;
  moveColumnLeft: string;
  moveColumnRight: string;
  deleteRow: string;
  deleteColumn: string;
  alignLeft: string;
  alignCenter: string;
  alignRight: string;
  addRow: string;
  addColumn: string;
  rowMoved: (row: number) => string;
  columnMoved: (column: number) => string;
};

export const defaultMarkdownEditorLabels: MarkdownEditorLabels = {
  toolbar: "Markdown formatting",
  selectionToolbar: "Selection formatting",
  bold: "Bold",
  italic: "Italic",
  strikethrough: "Strikethrough",
  inlineCode: "Inline code",
  bulletList: "Bullet list",
  orderedList: "Numbered list",
  taskList: "Task list",
  quote: "Quote",
  codeBlock: "Code block",
  divider: "Divider",
  undo: "Undo",
  redo: "Redo",
  source: "Markdown source",
  sourceRequired: "This content uses Markdown that is only available in source mode. Its source is preserved.",
  textStyle: (current) => `Text style: ${current}`,
  text: "Text",
  paragraph: "Paragraph",
  heading: (level) => `Heading ${level}`,
  headingShort: (level) => `H${level}`,
  link: "Edit link",
  linkUrl: "URL",
  linkUrlPlaceholder: "https://example.com",
  linkInvalid: "Enter a link this editor can keep, such as https://example.com.",
  applyLink: "Apply link",
  removeLink: "Remove link",
  image: "Insert image",
  imageUrl: "Image URL",
  imageUrlPlaceholder: "https://example.com/image.png",
  imageInvalid: "Enter an image address this editor can keep, such as https://example.com/image.png.",
  imageDescription: "Image description",
  uploadImages: "Upload images",
  uploads: "Image uploads",
  removeUpload: (fileName) => `Remove ${fileName}`,
  retryUpload: "Retry upload",
  uploadFailed: "Image upload failed.",
  uploadUrlRefused: "The upload returned an image address this editor cannot keep.",
  pendingUpload: (fileName) => `Image: ${fileName}`,
  uploadRejected: (maxMegabytes) => `Choose a PNG, JPEG, GIF, WebP or AVIF image up to ${maxMegabytes} MB.`,
  commands: "Insert block",
  mentions: "Mention people",
  noCommands: "No commands found",
  noMentions: "No people found",
  suggestionCount: (count, listLabel) => `${count} ${listLabel.toLowerCase()} suggestions`,
  dragHandle: "Drag to reorder block",
  dragHandleDescription: "Drag this block, or use Alt+ArrowUp and Alt+ArrowDown to move it.",
  dragHandleHint: "Drag to reorder · Alt+↑/↓ to move",
  blockMoved: (direction) => `Block moved ${direction}.`,
  taskItem: "Task item",
  table: "Table",
  rowActions: "Row actions",
  columnActions: "Column actions",
  tableGripDescription: "Drag to reorder, or use Alt and the arrow keys to move.",
  insertRowAbove: "Insert row above",
  insertRowBelow: "Insert row below",
  insertColumnLeft: "Insert column left",
  insertColumnRight: "Insert column right",
  moveRowUp: "Move row up",
  moveRowDown: "Move row down",
  moveColumnLeft: "Move column left",
  moveColumnRight: "Move column right",
  deleteRow: "Delete row",
  deleteColumn: "Delete column",
  alignLeft: "Align left",
  alignCenter: "Align center",
  alignRight: "Align right",
  addRow: "Add row",
  addColumn: "Add column",
  rowMoved: (row) => `Row moved to position ${row}.`,
  columnMoved: (column) => `Column moved to position ${column}.`,
};

export type MarkdownEditorContextValue = {
  engine: MarkdownEditorEngine | null;
  disabled: boolean;
  readOnly: boolean;
  /** Formatting is possible: the engine is mounted, enabled, writable and is the visible editor. */
  editable: boolean;
  labels: MarkdownEditorLabels;
  source: boolean;
  sourceRequired: boolean;
  isUrlAllowed: MarkdownUrlPolicy;
  setSource: (source: boolean) => void;
  canUpload: boolean;
  uploads: MarkdownImageUpload[];
  upload: (files: File[], position?: number) => void;
  retryUpload: (id: string) => void;
  removeUpload: (id: string) => void;
  uploadError: string | null;
};

export const MarkdownEditorContext = createContext<MarkdownEditorContextValue | null>(null);

export function useMarkdownEditor() {
  const context = useContext(MarkdownEditorContext);
  if (!context) throw new Error("Markdown editor parts require a MarkdownEditor parent.");
  return context;
}

export type MarkdownSourceContextValue = { markdown: string; setMarkdown: (value: string) => void };

/** The text changes at every keystroke, so it stays out of the context that the toolbar reads. */
export const MarkdownSourceContext = createContext<MarkdownSourceContextValue | null>(null);

export function useMarkdownSource() {
  const context = useContext(MarkdownSourceContext);
  if (!context) throw new Error("The Markdown source requires a MarkdownEditor parent.");
  return context;
}

export type MarkdownTaskSettings = Pick<MarkdownEditorContextValue, "disabled" | "readOnly"> & Pick<MarkdownEditorLabels, "taskItem">;

/** What every task checkbox reads: it holds still while someone types, so a long list redraws only the task that changes. */
export const MarkdownTaskSettingsContext = createContext<MarkdownTaskSettings | null>(null);

export function useMarkdownTaskSettings() {
  const settings = useContext(MarkdownTaskSettingsContext);
  if (!settings) throw new Error("Markdown task checkboxes require a MarkdownEditor parent.");
  return settings;
}

const unmountedSnapshot: MarkdownEditorSnapshot = {
  marks: { bold: false, italic: false, strike: false, code: false },
  blocks: { bulletList: false, orderedList: false, taskList: false, blockquote: false, codeBlock: false },
  heading: null,
  link: null,
  canUndo: false,
  canRedo: false,
  focused: false,
  formattable: false,
  inlineOnly: false,
  isEmpty: true,
  sourceRequired: false,
};
const subscribeNothing = () => () => {};
const readUnmounted = () => unmountedSnapshot;

export function useEngineSnapshot(engine: MarkdownEditorEngine | null): MarkdownEditorSnapshot {
  return useSyncExternalStore(engine?.subscribe ?? subscribeNothing, engine?.getSnapshot ?? readUnmounted, readUnmounted);
}

export function useMarkdownEditorSnapshot(): MarkdownEditorSnapshot {
  return useEngineSnapshot(useMarkdownEditor().engine);
}
