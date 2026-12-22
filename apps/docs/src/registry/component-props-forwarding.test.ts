import { expect, test } from "bun:test";
import { exportedComponents } from "../../scripts/forwarded-props";

const componentRoot = new URL("./sources/control-ui/", import.meta.url).pathname;

const noElementOfItsOwn: Record<string, string> = {
  "extensions/control-effects-root.tsx ControlEffectsRuntime": "runtime: writes the document root and renders nothing",
  "popup-parts.tsx PopupArrowShape": "internal part: the static path inside the popup arrows, which do forward props",
  "thread-rail.tsx ThreadRailPopover": "configuration element: ThreadRail reads its props and applies them to the popover it renders",
  "ui/code.tsx CodeTokenLine": "internal part: renders the text of one code row, which owns the element",
  "ui/markdown-elements.tsx MarkdownPre": "unwraps <pre>: the code block inside it is the element",
  "ui/responsive-dialog.tsx ResponsiveDialog": "headless root: picks Dialog or Drawer; the parts own the elements",
  "ui/rich-tooltip.tsx RichTooltipTour": "provider: tour state only",
};

const internalEditorParts: Record<string, string> = {
  "filter-bar/editor.tsx FilterBarEditor": "internal part: positions the shared editor for a chip or the add button",
  "markdown-editor/drag/drag-handle.tsx MarkdownEditorDragHandle": "internal part: mounted by the editor surfaces",
  "markdown-editor/live/preview/task-checkboxes.tsx LiveTaskCheckboxes": "internal part: portals one Checkbox per task line",
  "markdown-editor/table/table-controls.tsx MarkdownEditorTableControls": "internal part: mounted by the editor surfaces",
  "markdown-editor/table/table-grip.tsx TableGrip": "internal part: mounted by MarkdownEditorTableControls",
};

const missingForwarding: Record<string, string> = {
  "filter-bar/parts.tsx FilterBarChips": "gap: chips are reachable only by replacing them with `renderChip`",
};

const allowlist = { ...noElementOfItsOwn, ...internalEditorParts, ...missingForwarding };

async function componentsWithoutForwardedProps() {
  const components: string[] = [];
  for (const file of [...new Bun.Glob("**/*.tsx").scanSync(componentRoot)].sort()) {
    if (file.includes(".test.") || file.startsWith("email/")) continue;
    for (const { name, forwardsProps } of exportedComponents(file, await Bun.file(`${componentRoot}${file}`).text())) {
      if (!forwardsProps) components.push(`${file} ${name}`);
    }
  }
  return components;
}

const withoutForwardedProps = await componentsWithoutForwardedProps();

test("every exported component forwards the props it does not handle", () => {
  expect(withoutForwardedProps.filter((component) => !(component in allowlist))).toEqual([]);
});

test("the forwarding allowlist names only components that still need it", () => {
  expect(Object.keys(allowlist).filter((component) => !withoutForwardedProps.includes(component))).toEqual([]);
});

test.each([
  ["rest of a destructured parameter", "export function Part({ size, ...props }) { return <div {...props} /> }", true],
  ["whole props object", "export function Part(props) { return <div {...props} /> }", true],
  ["rest destructured in the body", "export function Part(props) { const { size, ...rest } = props; return <div {...rest} /> }", true],
  [
    "props merged into useRender",
    "export const Part = ({ render, ...props }) => useRender({ render, props: mergeProps(base, props) });",
    true,
  ],
  ["single keys read from props", "export function Part(props) { return <div className={props.className} /> }", false],
  [
    "keys destructured in the body",
    "export function Part(props) { const { className } = props; return <div className={className} /> }",
    false,
  ],
  ["rest that is never used", "export function Part({ size, ...props }) { return <div data-size={size} /> }", false],
  ["fixed list of props", "export function Part({ className }) { return <div className={className} /> }", false],
  ["no props", "function Part() { return <div /> }\nexport { Part };", false],
])("reads forwarding from source: %s", (_case, source, forwardsProps) => {
  expect(exportedComponents("part.tsx", source)).toEqual([{ name: "Part", line: 1, forwardsProps }]);
});
