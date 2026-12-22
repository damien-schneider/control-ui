import { describe, expect, test } from "bun:test";
import { Fragment } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  ThreadRail,
  ThreadRailFooter,
  ThreadRailItem,
  ThreadRailLine,
  ThreadRailPopover,
  ThreadRailSummary,
  ThreadRailTitle,
} from "./thread-rail";

function lineTags(html: string) {
  return html.match(/<button[^>]*data-slot="line"[^>]*>/g) ?? [];
}

describe("thread rail", () => {
  test("a line is described only by a summary its popover actually renders", () => {
    const html = renderToStaticMarkup(
      <ThreadRail>
        <ThreadRailItem>
          <ThreadRailLine />
          <ThreadRailPopover>
            <ThreadRailTitle>Rename the hook</ThreadRailTitle>
            <ThreadRailFooter>
              <ThreadRailSummary>Renamed in four files.</ThreadRailSummary>
            </ThreadRailFooter>
          </ThreadRailPopover>
        </ThreadRailItem>
        <ThreadRailItem>
          <ThreadRailLine />
          <ThreadRailPopover>
            <ThreadRailTitle>Run the tests</ThreadRailTitle>
          </ThreadRailPopover>
        </ThreadRailItem>
      </ThreadRail>,
    );
    const [described, bare] = lineTags(html);

    const summaryId = /aria-describedby="([^"]+)"/.exec(described ?? "")?.[1];
    expect(summaryId).toBeDefined();
    expect(html).toContain(`id="${summaryId}"`);
    expect(bare).not.toContain("aria-describedby");
  });

  test("data-active marks the active turn, not the turn in view", () => {
    const html = renderToStaticMarkup(
      <ThreadRail>
        <ThreadRailItem inView>
          <ThreadRailLine aria-label="First turn" />
        </ThreadRailItem>
        <ThreadRailItem active>
          <ThreadRailLine aria-label="Second turn" />
        </ThreadRailItem>
      </ThreadRail>,
    );
    const [inView, active] = html.match(/<div[^>]*data-slot="item"[^>]*>/g) ?? [];

    expect(inView).toContain('data-in-view="true"');
    expect(inView).not.toContain("data-active");
    expect(active).toContain('data-active="true"');
  });

  test("turns grouped in fragments keep their place and their popover", () => {
    const html = renderToStaticMarkup(
      <ThreadRail>
        {["first", "second"].map((turn) => (
          <Fragment key={turn}>
            <ThreadRailItem>
              <ThreadRailLine />
              <ThreadRailPopover>
                <ThreadRailTitle>{turn}</ThreadRailTitle>
              </ThreadRailPopover>
            </ThreadRailItem>
          </Fragment>
        ))}
      </ThreadRail>,
    );
    const titles = lineTags(html).map((line) => /aria-labelledby="([^"]+)"/.exec(line)?.[1]);

    expect(new Set(titles).size).toBe(2);
    for (const title of titles) expect(html).toContain(`id="${title}"`);
  });

  test("the card carries every prop of the current item's popover", () => {
    const html = renderToStaticMarkup(
      <ThreadRail>
        <ThreadRailItem>
          <ThreadRailLine />
          <ThreadRailPopover className="w-96" data-testid="turn-card">
            <ThreadRailTitle>Rename the hook</ThreadRailTitle>
          </ThreadRailPopover>
        </ThreadRailItem>
      </ThreadRail>,
    );
    const card = /<div[^>]*data-slot="popover"[^>]*>/.exec(html)?.[0];

    expect(card).toContain('data-testid="turn-card"');
    expect(card).toContain("w-96");
    expect(card).toContain('aria-hidden="true"');
  });

  test("a caller's aria-label replaces the default rail name", () => {
    expect(renderToStaticMarkup(<ThreadRail />)).toContain('aria-label="Conversation timeline"');
    const named = renderToStaticMarkup(<ThreadRail aria-label="Fil de la conversation" />);
    expect(named).toContain('aria-label="Fil de la conversation"');
    expect(named).not.toContain("Conversation timeline");
  });
});
