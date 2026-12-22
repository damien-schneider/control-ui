import type {
  JSONContent,
  MarkdownLexerConfiguration,
  MarkdownParseHelpers,
  MarkdownRendererHelpers,
  MarkdownToken,
  RenderContext,
} from "@tiptap/core";
import { TaskList } from "@tiptap/extension-list";

/** Not "taskList": once something parses tokens of that name, TipTap reads a list of bullets and tasks line by line and splits wrapped text. */
export const taskListToken = "tasks";

/** A token nothing parses, so the document opens as source. */
const underlinedTaskToken = "underlinedTask";

const startsWithTask = /^\s*[-+*]\s+\[[ xX]\]\s/;
const taskMarker = /^[ \t]*[-+*][ \t]+\[[ xX]\][ \t]/;
const listMarker = /^[ \t]*(?:[-+*]|\d{1,9}[.)])(?:[ \t]|$)/;
const textIndent = /^(?:[ \t]*(?:[-+*]|\d{1,9}[.)])(?=[ \t]))*[ \t]*/;
const headingUnderline = /^[ \t]*(?:-+|=+)[ \t]*$/;

const tabStop = 4;
/** TipTap takes this many columns off the lines below a task, whatever its marker. */
const nestedIndent = 2;
const columnAfter = (text = "") =>
  Array.from(text).reduce((column, character) => column + (character === "\t" ? tabStop - (column % tabStop) : 1), 0);
const columnOf = (line: string) => columnAfter(/^[ \t]*/.exec(line)?.[0]);
const textColumnOf = (line = "") => columnAfter(textIndent.exec(line)?.[0]);
const withoutIndent = (line: string, columns: number) =>
  columns ? " ".repeat(Math.max(0, columnOf(line) - columns)) + line.trimStart() : line;

/** Text after a block in a tight list item comes without a paragraph around it, which a list item cannot hold. */
export const listItemBlock = (token: MarkdownToken) => (token.type === "text" && token.tokens ? { ...token, type: "paragraph" } : token);

function asTaskListToken(token: MarkdownToken): MarkdownToken {
  if (token.type !== "taskList") return token;
  const items = token.items?.map((item) => ({ ...item, nestedTokens: item.nestedTokens?.map(asTaskListToken).map(listItemBlock) }));
  return { ...token, type: taskListToken, items };
}

/** The block at the very end of a token: the one the next line of text would continue. */
function lastBlock(token: MarkdownToken | undefined): MarkdownToken | undefined {
  switch (token?.type) {
    case taskListToken:
    case "list":
      return lastBlock(token.items?.at(-1));
    case "taskItem":
      return token.nestedTokens?.length ? lastBlock(token.nestedTokens.at(-1)) : token;
    case "list_item":
    case "blockquote":
      return lastBlock(token.tokens?.at(-1));
    default:
      return token;
  }
}

const isText = (block: MarkdownToken | undefined) => block?.type === "paragraph" || block?.type === "text";

/** Text in a paragraph cannot define a link. Reading it as a definition would make every `[label]` in the document that link. */
const withoutDefinition = (text = "") => text.replace(/^\s*\[/, "\\$&");

function isPlainText(text: string, nextLine: string, lexer: MarkdownLexerConfiguration) {
  if (listMarker.test(text) || headingUnderline.test(text)) return false;
  const line = withoutDefinition(text);
  return isText(lexer.blockTokens(line)[0]) && lexer.blockTokens(`${line}\n${nextLine}`)[0]?.type !== "table";
}

type ReadTasks = (lines: readonly string[]) => MarkdownToken | undefined;

/** What a line does to the line right above it in a task: "unindented" text belongs to it in Markdown, though TipTap would end the task there. */
function continuationOf(
  taskLines: readonly string[],
  line: string,
  nextLine: string,
  lexer: MarkdownLexerConfiguration,
  readTasks: ReadTasks,
): "underline" | "wrapped" | "unindented" | "indented" | null {
  const lineAbove = taskLines.at(-1) ?? "";
  const isUnderline = headingUnderline.test(line);
  if (!(lineAbove.trim() && (isUnderline || isPlainText(line.trimStart(), nextLine, lexer)))) return null;
  if (!isUnderline && columnOf(line) >= textColumnOf(lineAbove)) return "indented";
  const above = lastBlock(readTasks(taskLines));
  const isTaskText = above?.type === "taskItem" && isText(lastBlock(lexer.blockTokens(withoutDefinition(above.text)).at(-1)));
  if (isUnderline) {
    const innermostTask = taskLines.findLast((taskLine) => taskMarker.test(taskLine));
    return isTaskText && columnOf(line) >= textColumnOf(innermostTask) ? "underline" : null;
  }
  if (!(isTaskText || isText(above))) return null;
  const joined = lastBlock(readTasks([...taskLines, line]));
  return joined?.text?.startsWith(`${above?.text}\n`) ? "wrapped" : "unindented";
}

type OpenTask = { index: number; column: number; holdsOtherBlocks: boolean };

/** The tasks that the next line may still belong to, outermost first. The innermost says what the line does; reading all tasks around it for every line took minutes in a deep list. */
class OpenTasks {
  private tasks: OpenTask[] = [];

  get innermost() {
    const { index = 0, column = 0, holdsOtherBlocks = true } = this.tasks.at(-1) ?? {};
    return { index, column: this.tasks.length > 1 ? column : 0, holdsOtherBlocks };
  }

  /** A marker opens a task only where TipTap reads it, and what is below it, as if it stood alone. Beside other blocks it may be code or text. */
  addTask(index: number, column: number) {
    const parent = this.closeFrom(column);
    const start = (parent?.column ?? 0) + nestedIndent;
    const standsAlone = this.tasks[0]?.column === 0 && !parent?.holdsOtherBlocks && column >= start && column < start + tabStop;
    if (!parent || standsAlone) this.tasks.push({ index, column, holdsOtherBlocks: false });
    else parent.holdsOtherBlocks = true;
  }

  addLine(column: number, isIndentedText: boolean) {
    if (isIndentedText && !this.innermost.holdsOtherBlocks) return;
    const parent = this.closeFrom(column);
    if (parent) parent.holdsOtherBlocks = true;
  }

  isOutside(column: number) {
    const [outermost] = this.tasks;
    return outermost !== undefined && column <= outermost.column;
  }

  private closeFrom(column: number) {
    this.tasks = this.tasks.filter((task) => task.column < column);
    return this.tasks.at(-1);
  }
}

/** Indents the wrapped text of tasks under them. Null when a task's text is underlined: that is a heading, which no task can hold. */
function indentWrappedText(lines: readonly string[], lexer: MarkdownLexerConfiguration, readTasks: ReadTasks) {
  const indented = [...lines];
  const openTasks = new OpenTasks();
  const continuationAt = (index: number) => {
    const { index: start, column } = openTasks.innermost;
    const readAlone: ReadTasks = (taskLines) => readTasks(taskLines.map((line) => withoutIndent(line, column)));
    return continuationOf(indented.slice(start, index), lines[index] ?? "", lines[index + 1] ?? "", lexer, readAlone);
  };
  for (const [index, line] of lines.entries()) {
    if (!line.trim()) continue;
    const column = columnOf(line);
    if (taskMarker.test(line)) {
      if (openTasks.isOutside(column) && !lines[index - 1]?.trim()) return indented;
      openTasks.addTask(index, column);
      continue;
    }
    const continuation = continuationAt(index);
    switch (continuation) {
      case "underline":
        return null;
      case "wrapped":
        break;
      case "unindented":
        indented[index] = " ".repeat(textColumnOf(indented[index - 1])) + line.trimStart();
        break;
      default:
        if (openTasks.isOutside(column)) return indented;
        openTasks.addLine(column, continuation === "indented");
    }
  }
  return indented;
}

/** Where a paragraph ends for a block of this kind. Marked knows that by itself; TipTap's answers cut a paragraph after its first character. */
export const nowhereInText = () => -1;

const taskListTokenizer = TaskList.config.markdownTokenizer;

export const MarkdownTaskList = TaskList.extend({
  markdownTokenName: taskListToken,
  markdownTokenizer: taskListTokenizer && {
    ...taskListTokenizer,
    start: nowhereInText,
    tokenize(source, tokens, lexer) {
      if (!startsWithTask.test(source)) return undefined;
      const readTasks: ReadTasks = (taskLines) => {
        const token = taskListTokenizer.tokenize(taskLines.join("\n"), tokens, lexer);
        return token ? asTaskListToken(token) : undefined;
      };
      const lines = source.split("\n");
      const taskList = readTasks(lines);
      if (!taskList) return undefined;
      const indented = indentWrappedText(lines, lexer, readTasks);
      if (!indented) return { type: underlinedTaskToken, raw: taskList.raw };
      if (indented.every((line, index) => line === lines[index])) return taskList;
      const wrapped = readTasks(indented);
      const raw = wrapped?.raw?.split("\n").map((line, index) => line && lines[index]);
      return wrapped && { ...wrapped, raw: raw?.join("\n") };
    },
  },
});

const withoutCheckbox = (tokens: MarkdownToken[] = []) => tokens.filter((token) => token.type !== "checkbox");

function taskItemToken(item: MarkdownToken): MarkdownToken {
  const [text, ...blocks] = withoutCheckbox(item.tokens).map(listItemBlock);
  return { type: "taskItem", checked: item.checked, tokens: withoutCheckbox(text?.tokens), nestedTokens: blocks };
}

/** Whether a task in one of marked's own lists starts with text; the editor has no task that starts with a heading or another block. */
export function startsWithText(task: MarkdownToken) {
  const [text] = withoutCheckbox(task.tokens).map(listItemBlock);
  return text?.type === "paragraph" && withoutCheckbox(text.tokens).length > 0;
}

/** Bullets and tasks may share one Markdown list; the editor holds them as lists of their own, in the same order. */
export function parseBulletList(token: MarkdownToken, helpers: MarkdownParseHelpers): JSONContent[] {
  if (token.ordered) return [];
  const lists: { hasTasks: boolean; items: MarkdownToken[] }[] = [];
  for (const item of token.items ?? []) {
    const hasTasks = Boolean(item.task);
    const list = lists.at(-1);
    if (list?.hasTasks === hasTasks) list.items.push(item);
    else lists.push({ hasTasks, items: [item] });
  }
  return lists.flatMap(({ hasTasks, items }) =>
    hasTasks
      ? helpers.parseChildren([{ type: taskListToken, items: items.map(taskItemToken) }])
      : [helpers.createNode("bulletList", undefined, helpers.parseChildren(items))],
  );
}

type RenderItem = (node: JSONContent, helpers: MarkdownRendererHelpers, context: RenderContext) => string;

/** Text would take a rule for its underline, and a number other than 1 or a table for more text. A table also reads on into what is below it. */
function needsBlankLineBetween(above: JSONContent | undefined, { type, attrs }: JSONContent) {
  if (!above) return false;
  if (type === "table" || above.type === "table") return true;
  return above.type === "paragraph" && (type === "horizontalRule" || (type === "orderedList" && (attrs?.start ?? 1) !== 1));
}

/** TipTap sets only paragraphs apart with a blank line. */
export function renderListItem(render: RenderItem, node: JSONContent, helpers: MarkdownRendererHelpers, context: RenderContext) {
  const children = node.content ?? [];
  // the bare marker of an empty item has no text to underline, and a blank line under it would end the item
  const startsBare = node.type === "listItem" && context.level <= 1 && !children[0]?.content?.length;
  const content = children.map((child, index) =>
    needsBlankLineBetween(children[index - 1], child) && !(startsBare && index === 1) ? { type: "paragraph" } : child,
  );
  const renderChild = (child: JSONContent, index: number) => {
    const original = children[index] ?? child;
    return helpers.renderChild?.(original, index) ?? helpers.renderChildren([original]);
  };
  return render({ ...node, content }, { ...helpers, renderChild }, context);
}
