import { describe, expect, test } from "bun:test";
import type { ReactNode } from "react";
import { renderToString } from "react-dom/server";
import {
  DockablePanel,
  DockablePanelActions,
  DockablePanelClose,
  DockablePanelContent,
  DockablePanelDock,
  DockablePanelDragHandle,
  DockablePanelHeader,
  DockablePanelTitle,
  DockablePanelToggle,
} from "./ui/dockable-panel";

describe("DockablePanel", () => {
  test("renders non-modal panel anatomy with accessible placement actions", () => {
    const html = renderToString(
      <div className="relative">
        <DockablePanel>
          <DockablePanelHeader>
            <DockablePanelDragHandle>
              <DockablePanelTitle>Inspector</DockablePanelTitle>
            </DockablePanelDragHandle>
            <DockablePanelActions>
              <DockablePanelDock placement="left" />
              <DockablePanelToggle />
              <DockablePanelClose />
            </DockablePanelActions>
          </DockablePanelHeader>
          <DockablePanelContent>Selection details</DockablePanelContent>
        </DockablePanel>
      </div>,
    );

    expect(html).toContain('data-control-ui="dockable-panel"');
    expect(html).toContain('data-slot="root"');
    expect(html).toContain('data-placement="right"');
    for (const label of ["Dock panel left", "Move panel to left", "Close panel"]) {
      expect(html).toMatch(new RegExp(`<button[^>]*aria-label="${label}"`));
    }
    expect(html).not.toContain("drawer-backdrop");
    expect(html).not.toContain('aria-modal="true"');
  });

  test("keeps the title heading outside the drag button and names the button with it", () => {
    const html = renderToString(
      <DockablePanel>
        <DockablePanelHeader>
          <DockablePanelDragHandle>
            <DockablePanelTitle>Inspector</DockablePanelTitle>
          </DockablePanelDragHandle>
        </DockablePanelHeader>
      </DockablePanel>,
    );

    const titleId = html.match(/<h2[^>]*id="([^"]+)"[^>]*>Inspector<\/h2>/)?.[1];
    expect(titleId).toBeDefined();
    const dragButton = html.match(/<button[^>]*data-slot="drag-button"[^>]*><\/button>/)?.[0] ?? "";
    const dragButtonId = dragButton.match(/ id="([^"]+)"/)?.[1];
    expect(dragButton).toContain('aria-label="Drag panel"');
    expect(dragButton).toContain(`aria-labelledby="${dragButtonId} ${titleId}"`);
    expect(html).not.toMatch(/<button[^>]*>(?:(?!<\/button>).)*<h2/);
    expect(html).not.toContain("aria-pressed");
  });

  test("the panel takes its title as name until it gets a label of its own", () => {
    const panel = (label?: string) =>
      renderToString(
        <DockablePanel aria-label={label}>
          <DockablePanelTitle>Inspector</DockablePanelTitle>
        </DockablePanel>,
      );

    const titled = panel();
    expect(titled).toContain(`aria-labelledby="${titled.match(/<h2[^>]*id="([^"]+)"/)?.[1]}"`);
    const labelled = panel("Selection inspector");
    expect(labelled).toContain('aria-label="Selection inspector"');
    expect(labelled).not.toContain("aria-labelledby");
  });

  test("the move action and the dock actions keep different icons", () => {
    const icon = (html: string) => html.match(/<svg.*<\/svg>/)?.[0];
    const render = (action: ReactNode) => icon(renderToString(<DockablePanel>{action}</DockablePanel>));

    const move = render(<DockablePanelToggle />);
    expect(move).toBeDefined();
    expect(move).not.toBe(render(<DockablePanelDock placement="left" />));
  });
});
