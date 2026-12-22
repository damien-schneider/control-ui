import { expect, type Locator, type Page, test } from "@playwright/test";
import { expectMarkdown } from "./browser-test-helpers";
import { FIXTURE_ORIGIN, serveFixture } from "./fixtures/serve-fixture";

async function open(page: Page, search: string, name: string) {
  await serveFixture(page, "markdown-editor", { search });
  const editor = page.getByRole("textbox", { name, exact: true });
  await expect(editor).toHaveAttribute("contenteditable", "true");
  return editor;
}

type Transfer = { files?: string[]; text?: string; html?: string };

/** Dispatches a paste, drag or drop carrying the transfer and says whether the page handled it. */
function transfer(target: Locator, kind: "paste" | "dragover" | "drop", content: Transfer) {
  return target.evaluate(
    (element, { type, data }) => {
      const carried = new DataTransfer();
      for (const name of data.files ?? []) carried.items.add(new File([new Uint8Array([137, 80])], name, { type: "image/png" }));
      if (data.text !== undefined) carried.setData("text/plain", data.text);
      if (data.html !== undefined) carried.setData("text/html", data.html);
      const init = { bubbles: true, cancelable: true };
      const event =
        type === "paste"
          ? new ClipboardEvent("paste", { ...init, clipboardData: carried })
          : new DragEvent(type, { ...init, dataTransfer: carried });
      element.dispatchEvent(event);
      return event.defaultPrevented;
    },
    { type: kind, data: content },
  );
}

test.describe("Markdown editor", () => {
  test("redoing an undone upload leaves no placeholder that never finishes", async ({ page }) => {
    await page.route(`${FIXTURE_ORIGIN}/upload?*`, () => {});
    const editor = await open(page, "", "Comment");
    await transfer(editor, "paste", { files: ["shot.png"] });
    await expect(editor.locator("[data-image-upload]")).toHaveCount(1);
    await page.getByRole("button", { name: "Undo", exact: true }).click();
    await expect(page.getByRole("button", { name: "Remove shot.png" })).toHaveCount(0);
    await editor.press("ControlOrMeta+Shift+z");
    await expect(editor.locator("[data-image-upload]")).toHaveCount(0);
  });

  test("a link applied with nothing selected shows its address, and text typed after a link stays outside it", async ({ page }) => {
    const editor = await open(page, "", "Comment");
    await editor.pressSequentially("See ");
    await page.getByRole("button", { name: "Edit link", exact: true }).click();
    await page.getByRole("textbox", { name: "URL", exact: true }).fill("https://example.com/guide");
    await page.getByRole("button", { name: "Apply link", exact: true }).click();
    const link = editor.getByRole("link");
    await expect(link).toHaveText("https://example.com/guide");
    await expect(editor).toBeFocused();
    await editor.pressSequentially(" first");
    await expect(link).toHaveText("https://example.com/guide");
    await expect(editor).toContainText("See https://example.com/guide first");
  });

  test("cells copied from a spreadsheet paste as text, not as the picture that comes with them", async ({ page }) => {
    const editor = await open(page, "", "Comment");
    const html = "<table><tbody><tr><td>Q1</td><td>Q2</td></tr></tbody></table>";
    await transfer(editor, "paste", { files: ["cells.png"], text: "Q1\tQ2", html });
    await expect(editor).toContainText("Q1");
    await expect(page.getByRole("button", { name: "Remove cells.png" })).toHaveCount(0);
  });

  test("Markdown pasted in a code block stays as written", async ({ page }) => {
    const editor = await open(page, "?draft=%60%60%60%0Acode%0A%60%60%60", "Comment");
    await editor.locator("pre").click();
    await page.keyboard.press("End");
    await transfer(editor, "paste", { text: "\n# title\n- item" });
    await expectMarkdown(page, "```\ncode\n# title\n- item\n```");
  });

  test("source stays in place while its last unsupported tag is edited away", async ({ page }) => {
    await open(page, "", "Comment");
    await page.getByRole("button", { name: "Load HTML source" }).click();
    const source = page.getByRole("textbox", { name: "Comment", exact: true });
    await source.fill("Preserve me");
    await expect(source).toHaveValue("Preserve me");
    await expect(source).toBeFocused();
    await page.keyboard.type("!");
    await expect(source).toHaveValue("Preserve me!");
    await page.getByRole("button", { name: "Markdown source" }).click();
    await expect(page.locator(".tiptap")).toHaveText("Preserve me!");
  });

  test("moving a block twice the same way is announced twice", async ({ page }) => {
    await open(page, "?draft=one%0A%0Atwo%0A%0Athree", "Comment");
    await page.locator(".tiptap p").first().hover();
    const handle = page.getByRole("button", { name: "Drag to reorder block" });
    const status = page.getByRole("status").filter({ hasText: "Block moved down." });
    await handle.press("Alt+ArrowDown");
    const first = await status.textContent();
    await handle.press("Alt+ArrowDown");
    await expectMarkdown(page, "two\n\nthree\n\none");
    expect(await status.textContent()).not.toBe(first);
  });

  test("a file dropped on an editor without an uploader does not replace the page", async ({ page }) => {
    const editor = await open(page, "?example=plain", "Notes");
    for (const target of [editor, page.locator("#format-bar")]) {
      expect(await transfer(target, "dragover", { files: ["shot.png"] })).toBe(true);
      expect(await transfer(target, "drop", { files: ["shot.png"] })).toBe(true);
    }
    expect(await transfer(page.getByLabel("Status reports"), "dragover", { files: ["shot.png"] })).toBe(false);
  });

  test("a file dropped on an editor without an uploader reaches the dropzone around it", async ({ page }) => {
    const editor = await open(page, "?example=dropzone", "Notes");
    expect(await transfer(editor, "drop", { files: ["shot.png"] })).toBe(true);
    await expect(page.getByLabel("Dropped files")).toHaveText("shot.png");
  });

  test("a status handler given after mount hears the current status", async ({ page }) => {
    await open(page, "?example=plain", "Notes");
    await expect(page.getByLabel("Status reports")).toHaveText("1");
    const toggle = page.getByRole("button", { name: "Toggle status handler" });
    await toggle.click();
    await toggle.click();
    await expect(page.getByLabel("Status reports")).toHaveText("2");
  });

  test("typing text once written in source keeps the rich view", async ({ page }) => {
    await open(page, "", "Comment");
    await page.getByRole("button", { name: "Load HTML source" }).click();
    const comment = page.getByRole("textbox", { name: "Comment", exact: true });
    await comment.fill("abc");
    await page.getByRole("button", { name: "Load external value" }).click();
    await expect(comment).toHaveAttribute("contenteditable", "true");
    await comment.press("ControlOrMeta+a");
    await page.keyboard.type("abcd");
    await expectMarkdown(page, "abcd");
    await expect(comment).toHaveAttribute("contenteditable", "true");
    await expect(comment).toBeFocused();
  });

  test("a document the rich view would change opens as source, and typing never leaves the rich view", async ({ page }) => {
    await serveFixture(page, "markdown-editor", { search: `?draft=${encodeURIComponent("1. ### Install\n2. ### Run")}` });
    const comment = page.getByRole("textbox", { name: "Comment", exact: true });
    await expect(page.getByRole("status").filter({ hasText: "source" })).toBeVisible();
    await expect(comment).toHaveValue("1. ### Install\n2. ### Run");
    await page.getByRole("button", { name: "Clear draft" }).click();
    await expect(comment).toHaveAttribute("contenteditable", "true");
    await comment.click();
    await page.keyboard.type("- 1. see ftp://example.com/my_file");
    await expect(comment).toHaveAttribute("contenteditable", "true");
    await expect(comment).toBeFocused();
  });

  test("an inline status handler hears about changes only, and the toolbar takes element props", async ({ page }) => {
    const editor = await open(page, "?example=plain", "Notes");
    await expect(page.getByLabel("Status reports")).toHaveText("1");
    await editor.click();
    await page.keyboard.type("more");
    await expect(page.getByLabel("Status reports")).toHaveText("1");
    await expect(page.locator("#format-bar")).toHaveClass(/px-6/);
  });

  test("the selection toolbar is reached with Alt+F10 and left with Escape", async ({ page }) => {
    const editor = await open(page, "?example=bubble-menu", "Project notes");
    const bubble = page.getByRole("toolbar", { name: "Selection formatting", exact: true });
    await editor.getByText("clearer feedback", { exact: true }).dblclick();
    await expect(bubble).toBeVisible();
    await page.keyboard.press("Alt+F10");
    await expect(bubble.getByRole("button").first()).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(bubble).toHaveCount(0);
    await expect(editor).toBeFocused();
  });

  test("a right-to-left table moves its columns the way the arrows and the pointer point", async ({ page }) => {
    const editor = await open(page, "?example=plain", "Notes");
    await page.evaluate(() => {
      document.documentElement.dir = "rtl";
    });
    const headers = async () => (await editor.locator("th").allInnerTexts()).map((text) => text.trim());
    await editor.locator("th").first().hover();
    const grip = page.locator('[data-markdown-table-grip="column"]');
    await grip.focus();
    await page.keyboard.press("Alt+ArrowLeft");
    expect(await headers()).toEqual(["b", "a", "c"]);

    // the grip follows the moved column until the pointer enters another cell
    await editor.locator("td").last().hover();
    await editor.locator("th").first().hover();
    const from = await grip.boundingBox();
    const last = await editor.locator("th").last().boundingBox();
    if (!(from && last)) throw new Error("The table is not rendered");
    await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
    await page.mouse.down();
    await page.mouse.move(last.x + 2, from.y + from.height / 2, { steps: 5 });
    await page.mouse.up();
    expect(await headers()).toEqual(["a", "c", "b"]);
  });
});

test.describe("Chat composer editor", () => {
  test("a value the application corrects while someone types keeps the caret in place", async ({ page }) => {
    const editor = await open(page, "?example=composer", "Message");
    await editor.click();
    await page.keyboard.type("fast -");
    await expect(editor).not.toHaveAttribute("aria-invalid");
    await page.keyboard.type("- and steady");
    await expect(page.getByLabel("Message value")).toHaveText("fast — and steady");
    await expect(editor).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByTestId("composer-editor").getByRole("textbox")).toHaveCount(1);
  });

  test("inserted lines stay lines when typing goes on", async ({ page }) => {
    const editor = await open(page, "?example=composer", "Message");
    await page.getByRole("button", { name: "Insert two lines" }).click();
    await expect(editor).toBeFocused();
    await page.keyboard.type("!");
    await page.keyboard.press("Home");
    await page.keyboard.type("x");
    expect(await page.getByLabel("Message value").textContent()).toBe("one\nxtwo!");
  });

  test("a mention put before a space adds no second one", async ({ page }) => {
    const editor = await open(page, "?example=composer", "Message");
    await editor.click();
    await page.keyboard.type("hi  ok");
    for (let step = 0; step < 3; step += 1) await page.keyboard.press("ArrowLeft");
    await page.keyboard.type("@sa");
    await expect(page.getByRole("listbox")).toBeVisible();
    await expect(page.locator('[data-popup-kind="trigger-menu"][data-slot="root"]')).toHaveClass(/w-96/);
    await page.keyboard.press("Enter");
    expect(await page.getByLabel("Message value").textContent()).toBe("hi @Sam ok");
    await page.keyboard.type("a");
    expect(await page.getByLabel("Message value").textContent()).toBe("hi @Sam aok");
  });
});

test("the send aurora stops painting once it has swept past", async ({ page }) => {
  await serveFixture(page, "markdown-editor", { search: "?example=aurora", skin: "refined" });
  await page.getByRole("button", { name: "Send", exact: true }).click();
  const aurora = page.getByTestId("aurora");
  await expect(aurora).toHaveCSS("visibility", "visible");
  await expect(aurora).toHaveClass(/h-20/);
  await aurora.evaluate((element) => Promise.all(element.getAnimations().map((animation) => animation.finished)));
  await expect(aurora).toHaveCSS("visibility", "hidden");
});
