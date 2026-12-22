import { expect, test } from "@playwright/test";
import { screenshotDifference } from "./browser-test-helpers";

test.beforeEach(async ({ page }) => {
  await page.goto("/components/button");
});

test("knobs set on a family root paint pseudo-elements", async ({ page }) => {
  await page.evaluate(() => {
    document.body.insertAdjacentHTML(
      "beforeend",
      `
        <div id="transcript-divider" class="cui-transcript-divider" data-control-family="transcript-divider" data-control-ui="transcript-divider" data-slot="root" style="--cui-transcript-divider-line-color: rgb(13 14 15)"></div>
      `,
    );
  });

  const colors = await page.evaluate(() => {
    const pseudoBackground = (id: string, pseudo: string) => {
      const element = document.getElementById(id);
      if (!element) throw new Error(`Missing ${id}`);
      return getComputedStyle(element, pseudo).backgroundColor;
    };

    return {
      dividerBefore: pseudoBackground("transcript-divider", "::before"),
      dividerAfter: pseudoBackground("transcript-divider", "::after"),
    };
  });

  expect(colors).toEqual({
    dividerBefore: "rgb(13, 14, 15)",
    dividerAfter: "rgb(13, 14, 15)",
  });
});

// WebKit does not report the computed style of ::placeholder, so the painted text answers for it
test("a placeholder knob paints from the family root and from the field itself", async ({ page }) => {
  await page.evaluate(() => {
    document.body.insertAdjacentHTML(
      "beforeend",
      `
        <div id="composer" style="position: fixed; inset: 0 auto auto 0; z-index: 9999; background: white" class="cui-chat-composer" data-control-family="chat-composer" data-control-ui="chat-composer" data-slot="root">
          <textarea id="composer-input" class="cui-chat-composer" data-control-family="chat-composer" data-control-ui="chat-composer" data-slot="textarea" placeholder="Composer"></textarea>
        </div>
      `,
    );
  });
  const input = page.locator("#composer-input");
  const paintKnob = async (id: string, color: string) => {
    await page.locator(`#${id}`).evaluate((element, value) => {
      element.style.setProperty("--cui-chat-composer-input-placeholder-foreground", value);
    }, color);
    return input.screenshot();
  };
  const paintDirectly = async (color: string) => {
    const style = await page.addStyleTag({ content: `#composer-input::placeholder { color: ${color} !important; }` });
    const painted = await input.screenshot();
    await style.evaluate((element) => element.parentNode?.removeChild(element));
    return painted;
  };
  const differenceBetween = async (first: Buffer, second: Buffer) => (await screenshotDifference(page, [first, second])).largest;

  const untouched = await input.screenshot();
  const fromRoot = await paintKnob("composer", "rgb(200 30 40)");
  expect(await differenceBetween(untouched, fromRoot)).toBeGreaterThan(20);
  expect(await differenceBetween(fromRoot, await paintDirectly("rgb(200 30 40)"))).toBe(0);
  const fromField = await paintKnob("composer-input", "rgb(20 90 220)");
  expect(await differenceBetween(fromField, await paintDirectly("rgb(20 90 220)"))).toBe(0);
});

test("knobs set on a family root reach every descendant slot", async ({ page }) => {
  await page.evaluate(() => {
    document.body.insertAdjacentHTML(
      "beforeend",
      `
        <div class="cui-chat-composer" data-control-family="chat-composer" data-control-ui="chat-composer" data-slot="root" style="--cui-chat-composer-shell-background: rgb(24 25 26)">
          <div id="composer-shell" class="cui-chat-composer" data-control-family="chat-composer" data-control-ui="chat-composer" data-slot="shell"></div>
        </div>
        <section class="cui-activity" data-control-family="activity" data-control-ui="activity" data-slot="root" style="--cui-activity-row-foreground: rgb(27 28 29)">
          <button id="reasoning-trigger" class="cui-activity" data-control-family="activity" data-control-ui="activity" data-slot="trigger">Reasoning</button>
        </section>
        <div class="cui-code" data-control-family="code" data-control-ui="code" data-slot="root" style="--cui-code-title-foreground: rgb(30 31 32)">
          <span id="code-title" class="cui-code" data-control-family="code" data-control-ui="code" data-slot="title">Code</span>
        </div>
        <div class="cui-inline-attachment" data-control-family="inline-attachment" data-control-ui="inline-attachment" data-slot="root" style="--cui-inline-attachment-content-foreground: rgb(33 34 35)">
          <span id="inline-attachment-content" class="cui-inline-attachment" data-control-family="inline-attachment" data-control-ui="inline-attachment" data-slot="content">Content</span>
        </div>
        <article class="cui-inline-citation" data-control-family="inline-citation" data-control-ui="inline-citation" data-slot="source" style="--cui-inline-citation-quote-background: rgb(39 40 41); --cui-inline-citation-quote-radius: 17px">
          <blockquote id="inline-citation-quote" class="cui-inline-citation" data-control-family="inline-citation" data-control-ui="inline-citation" data-slot="source-quote">Quote</blockquote>
        </article>
        <div class="cui-task-list" data-control-family="task-list" data-control-ui="task-list" data-slot="root" style="--cui-task-list-item-foreground: rgb(36 37 38)">
          <span id="task-list-item" class="cui-task-list" data-control-family="task-list" data-control-ui="task-list" data-slot="item">Task</span>
        </div>
      `,
    );
  });

  const styles = await page.evaluate(() => {
    const style = (id: string) => {
      const element = document.getElementById(id);
      if (!element) throw new Error(`Missing ${id}`);
      return getComputedStyle(element);
    };

    return {
      composerShell: style("composer-shell").backgroundColor,
      reasoning: style("reasoning-trigger").color,
      codeTitle: style("code-title").color,
      inlineAttachmentContent: style("inline-attachment-content").color,
      inlineCitationQuote: {
        background: style("inline-citation-quote").backgroundColor,
        radius: style("inline-citation-quote").borderRadius,
      },
      taskListItem: style("task-list-item").color,
    };
  });

  expect(styles).toEqual({
    composerShell: "rgb(24, 25, 26)",
    reasoning: "rgb(27, 28, 29)",
    codeTitle: "rgb(30, 31, 32)",
    inlineAttachmentContent: "rgb(33, 34, 35)",
    inlineCitationQuote: { background: "rgb(39, 40, 41)", radius: "17px" },
    taskListItem: "rgb(36, 37, 38)",
  });
});
