import { expect, type Page, test } from "@playwright/test";
import { serveFixture } from "./fixtures/serve-fixture";

const openPart = (page: Page, part: string) => serveFixture(page, "chat-kit-behavior", { search: `?part=${part}`, skin: "none" });

test("keys pressed in a popup opened from a tool approval decide nothing", async ({ page }) => {
  await openPart(page, "tool-approval");
  await page.getByRole("button", { name: "Details" }).click();
  await expect(page.getByRole("button", { name: "Inside the popup" })).toBeFocused();
  await page.keyboard.press("ControlOrMeta+Enter");
  await expect(page.getByLabel("Approvals")).toHaveText("0");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Inside the popup" })).toBeHidden();
  await expect(page.getByLabel("Denials")).toHaveText("0");
  await page.keyboard.press("Escape");
  await expect(page.getByLabel("Denials")).toHaveText("1");
});

test("a decision on its way to the server can't be sent twice, and the pressed button keeps focus", async ({ page }) => {
  await openPart(page, "tool-approval");
  const approve = page.getByRole("button", { name: "Approve" });
  await approve.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByLabel("Approvals")).toHaveText("1");
  await expect(approve).toBeDisabled();
  await expect(approve).toBeFocused();
  await page.keyboard.press("ControlOrMeta+Enter");
  await page.keyboard.press("Escape");
  await expect(page.getByLabel("Approvals")).toHaveText("1");
  await expect(page.getByLabel("Denials")).toHaveText("0");
});

test("Continue hands the keyboard to a question that has no answer yet", async ({ page }) => {
  await openPart(page, "user-ask");
  const submit = page.getByRole("button", { name: /Continue|Submit answers/ });
  await submit.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByText("Which color?", { exact: true })).toBeVisible();
  await expect(submit).toBeDisabled();
  await page.keyboard.press("2");
  await expect(page.getByRole("radio", { name: "Red" })).toBeChecked();
  await page.keyboard.press("Enter");
  await expect(page.getByLabel("Answers")).toHaveText('{"size":"small","color":"red"}');
});

test("keys pressed in a popup opened from a question answer nothing", async ({ page }) => {
  await openPart(page, "user-ask");
  await page.getByRole("button", { name: "Details" }).click();
  await expect(page.getByRole("button", { name: "Inside the popup" })).toBeFocused();
  await page.keyboard.press("2");
  await expect(page.getByRole("radio", { name: "Small", includeHidden: true })).toBeChecked();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Inside the popup" })).toBeHidden();
  await expect(page.getByLabel("Dismissals")).toHaveText("0");
});

test("a question keeps its keyboard flow with a caller's ref", async ({ page }) => {
  await openPart(page, "user-ask");
  await page.getByRole("button", { name: "Mark the card" }).click();
  const card = page.locator('[data-control-ui="user-ask"][data-slot="root"]');
  await expect(card).toHaveAttribute("data-from-caller", "");
  await page.getByRole("button", { name: "Next question" }).focus();
  await page.keyboard.press("Enter");
  await expect(card).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByLabel("Dismissals")).toHaveText("1");
});

test("answers are numbered as they read, also when one arrives late or they change places", async ({ page }) => {
  await openPart(page, "late-user-ask");
  const numbers = () => page.locator('[data-slot="question"][data-active] [data-slot="option"]').allInnerTexts();
  const compact = async () => (await numbers()).map((text) => text.replace(/\s+/g, " ").trim());
  await expect.poll(compact).toEqual(["1 small", "2 large", "3 Other"]);
  await page.getByRole("button", { name: "Add medium" }).click();
  await expect.poll(compact).toEqual(["1 small", "2 medium", "3 large", "4 Other"]);
  await page.getByRole("button", { name: "Reverse sizes" }).click();
  await expect.poll(compact).toEqual(["1 large", "2 medium", "3 small", "4 Other"]);
  await page.getByRole("radio", { name: "large" }).focus();
  await page.keyboard.press("3");
  await expect(page.getByRole("radio", { name: "small" })).toBeChecked();
});

test("a question added before the open one leaves the open one in place", async ({ page }) => {
  await openPart(page, "late-user-ask");
  await page.getByRole("radio", { name: "small" }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByText("Which color?", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Ask for the material first" }).click();
  await expect(page.getByText("Which color?", { exact: true })).toBeVisible();
  await expect(page.getByRole("radio", { name: "Blue" })).toBeVisible();
  await page.getByRole("radio", { name: "Blue" }).click();
  await page.getByRole("button", { name: "Submit answers" }).click();
  await expect(page.getByLabel("Answers")).toHaveText('{"size":"small","color":"blue"}');
});

test("editing a filter marks its current value and operator, and picking the same value again closes the list", async ({ page }) => {
  await openPart(page, "filter-bar");
  await page.getByRole("button", { name: "Edit value: bug" }).click();
  await expect(page.getByRole("option", { name: "bug" })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("option", { name: "docs" })).toHaveAttribute("aria-selected", "false");
  await page.getByRole("option", { name: "bug" }).click();
  await expect(page.getByRole("listbox")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Edit value: bug" })).toBeVisible();

  await page.getByRole("button", { name: /^Edit operator/ }).click();
  await expect(page.locator('[role="option"][aria-selected="true"]')).toHaveCount(1);
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Edit value: bug" }).click();
  await page.getByRole("option", { name: "docs" }).click();
  await expect(page.getByRole("button", { name: "Edit value: docs" })).toBeVisible();
});

test("a citation's popup has a name, and its last page keeps keyboard focus", async ({ page }) => {
  await openPart(page, "citation");
  await page.getByRole("button", { name: /a\.example \+1/ }).click();
  await expect(page.getByRole("dialog", { name: "Sources" })).toBeVisible();
  const next = page.getByRole("button", { name: "Next source" });
  await next.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("link", { name: "b.example" })).toBeVisible();
  await expect(next).toBeDisabled();
  await expect(next).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Sources" })).toBeHidden();
});

test("sending a reply keeps focus on Send, so Escape still closes the notification", async ({ page }) => {
  await openPart(page, "notification");
  await page.getByRole("textbox", { name: "Reply" }).fill("On my way");
  const send = page.getByRole("button", { name: "Send reply" });
  await send.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByLabel("Replies")).toHaveText("1");
  await expect(send).toBeDisabled();
  await expect(send).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Assistant", exact: true })).toBeFocused();
});

test("Escape that cancels an IME composition leaves the notification open", async ({ page }) => {
  await openPart(page, "notification");
  const reply = page.getByRole("textbox", { name: "Reply" });
  await reply.focus();
  await reply.dispatchEvent("keydown", { key: "Escape", isComposing: true });
  await expect(page.locator('[data-slot="island"]')).toHaveAttribute("data-state", "expanded");
  await reply.press("Escape");
  await expect(page.locator('[data-slot="island"]')).toHaveAttribute("data-state", "collapsed");
});

test("a removed filter leaves although the spinner in it never stops", async ({ page }) => {
  await openPart(page, "loading-filter-bar");
  const chip = page.locator('[data-control-ui="filter-bar"][data-slot="chip"]');
  await expect.poll(() => chip.evaluate((node) => node.getAnimations({ subtree: true }).length)).toBeGreaterThan(0);
  await page.getByRole("button", { name: /^Remove/ }).click();
  await expect(chip).toHaveCount(0);
});

test("filter chips leave the browser's Alt+arrow history shortcut alone", async ({ page }) => {
  await openPart(page, "filter-bar");
  const value = page.getByRole("button", { name: "Edit value: bug" });
  await value.focus();
  const canceled = await value.evaluate(
    (element) => !element.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", altKey: true, bubbles: true, cancelable: true })),
  );
  expect(canceled).toBe(false);
  await expect(value).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(page.getByRole("button", { name: /^Edit operator/ })).toBeFocused();
  await expect(page.getByRole("button", { name: "Effacer", exact: true })).toBeVisible();
});

test("a parent re-render between two samples leaves the waveform scrolling", async ({ page }) => {
  await openPart(page, "visualizer");
  await expect(page.locator("body")).toHaveAttribute("data-scrolls-after-render", "1");
});

test("a recorder speaks and shows its errors in the host's words", async ({ page }) => {
  await openPart(page, "recorder");
  await page.getByRole("button", { name: "Start voice recording" }).click();
  const recorder = page.getByRole("group", { name: "Voice recorder" });
  await expect(recorder.getByRole("status")).toHaveText("Enregistrement impossible (NotSupportedError)");
  await expect(recorder.locator('[data-slot="status"][data-control-family="audio-recorder"]')).toHaveText(
    "Enregistrement impossible (NotSupportedError)",
  );
});

test("a card streamed into the thread is complete from its first frame", async ({ page }) => {
  await openPart(page, "streamed-tasks");
  await expect(page.getByTestId("streamed")).toHaveAttribute("data-first-commit", /2 of 2/);
  await openPart(page, "streamed-question");
  await expect(page.getByTestId("streamed")).toHaveAttribute("data-first-commit", /Which size\?/);
});

test("an attachment whose image failed before hydration shows the document instead", async ({ page }) => {
  await page.route("**/missing.png", (route) => route.fulfill({ status: 404, body: "" }));
  await openPart(page, "hydrated-attachment");
  const attachment = page.getByRole("button", { name: "Open attachment: Report" });
  await expect(attachment.locator('[data-slot="document"]')).toBeVisible();
  await expect(attachment.locator("img")).toHaveCount(0);
});
