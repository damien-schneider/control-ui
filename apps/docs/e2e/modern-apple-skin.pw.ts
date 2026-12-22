import { expect, type Page, test } from "@playwright/test";
import { THEME_EDITOR_STORAGE_KEY, THEME_STORAGE_KEY } from "../components/theme";
import { waitForReactHydration } from "./browser-test-helpers";
import { disableAnchorSupport, expectHighlightOn } from "./track-highlight-helpers";

test.use({ launchOptions: { args: ["--disable-webgl"] } });

type SidebarRowPaint = { selectedFill: string; hoverFill: string; restingForeground: string; selectedIconColor: string };

async function expectSelectionEmphasisFollowsSidebarFocus(page: Page, behavior: "hover" | "slide", paint: SidebarRowPaint) {
  const indicator = page.getByRole("combobox", { name: "Menu highlight" });
  const sidebar = page.getByRole("group", { name: "Sidebar", exact: true });
  const agents = sidebar.getByRole("button", { name: "Agents", exact: true });
  const workflows = sidebar.getByRole("button", { name: "Workflows", exact: true });
  await indicator.focus();
  await indicator.selectOption(behavior);
  const highlight = sidebar.locator('[data-control-family="track-highlight"]').first();
  const slides = behavior === "slide";
  const selection = slides ? highlight : workflows;
  await workflows.hover();
  if (slides) await expectHighlightOn(highlight, workflows);
  else await expect(highlight).toHaveCount(0);
  await expect(selection).toHaveCSS("background-color", paint.hoverFill);
  await expect(agents).toHaveAttribute("data-active", "true");

  await workflows.click();
  await page.mouse.move(0, 0);
  await expect(workflows).toHaveAttribute("data-active", "true");
  await expect(workflows).toHaveCSS("font-weight", "600");
  if (slides) await expectHighlightOn(highlight, workflows);
  await expect(selection).not.toHaveCSS("background-color", paint.selectedFill);
  await expect(workflows).not.toHaveCSS("color", paint.restingForeground);
  const emphasizedForeground = await workflows.evaluate((element) => getComputedStyle(element).color);
  await expect(workflows.locator("svg")).toHaveCSS("color", emphasizedForeground);
  if (slides) {
    await agents.hover();
    await expectHighlightOn(highlight, agents);
    await expect(workflows).toHaveCSS("color", paint.restingForeground);
    await page.mouse.move(0, 0);
  }

  await indicator.focus();
  await expect(selection).toHaveCSS("background-color", paint.selectedFill);
  await expect(workflows).toHaveCSS("color", paint.restingForeground);
  await expect(workflows.locator("svg")).toHaveCSS("color", paint.selectedIconColor);
  await agents.focus();
  await page.keyboard.press("Enter");
  await expect(agents).toHaveAttribute("data-active", "true");
  await expect(sidebar.getByRole("button", { name: "Tools", exact: true })).toBeDisabled();
}

test.describe("macOS", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(
      ({ skinKey, modeKey }) => {
        localStorage.setItem(skinKey, JSON.stringify({ skin: "modern-apple", reduceMotion: true }));
        localStorage.setItem(modeKey, "light");
      },
      { skinKey: THEME_EDITOR_STORAGE_KEY, modeKey: THEME_STORAGE_KEY },
    );
  });

  test("danger stays red in both modes and ghost buttons remain unfilled", async ({ page }) => {
    await page.goto("/components/button");
    await expect(page.getByRole("combobox", { name: "Skin", exact: true })).toContainText("macOS");
    const danger = page.getByRole("button", { name: "Danger", exact: true }).first();
    for (const dark of [false, true]) {
      await page.mouse.move(0, 0);
      await page.evaluate((isDark) => document.documentElement.classList.toggle("dark", isDark), dark);
      for (const hover of [false, true]) {
        if (hover) await danger.hover();
        const channels = await danger.evaluate((element) => {
          const canvas = document.createElement("canvas");
          canvas.width = 1;
          canvas.height = 1;
          const context = canvas.getContext("2d");
          if (!context) throw new Error("Canvas unavailable for color measurement");
          context.fillStyle = getComputedStyle(element).backgroundColor;
          context.fillRect(0, 0, 1, 1);
          return Array.from(context.getImageData(0, 0, 1, 1).data);
        });
        expect(channels[0]).toBeGreaterThan(channels[2] * 2);
      }
    }
    const ghost = page.getByRole("tabpanel", { name: "Preview", exact: true }).getByRole("button", { name: "Ghost", exact: true });
    await expect(ghost).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    await expect(ghost).toHaveCSS("backdrop-filter", "none");
  });

  test("sidebar stays flush and the content has no inset frame", async ({ page }) => {
    await page.goto("/components/popover");
    await expect(page.getByRole("combobox", { name: "Skin", exact: true })).toContainText("macOS");
    const sidebar = page.locator('[data-control-family="sidebar"][data-slot="root"].peer');
    await expect(sidebar).toHaveAttribute("data-variant", "sidebar");
    await expect(sidebar.locator('[data-slot="inner"]')).toHaveCSS("border-radius", "0px");
    await expect(sidebar.locator('[data-slot="container"]')).toHaveCSS("padding", "0px");
    const content = page.locator("[data-docs-content]");
    await expect(content).toHaveCSS("margin", "0px");
    await expect(content).toHaveCSS("border-radius", "0px");
    await expect(content).toHaveCSS("border-width", "0px");
    await expect(content).toHaveCSS("box-shadow", "none");
    const resize = page.getByRole("separator", { name: /Resize sidebar/ });
    await expect(resize).toHaveAttribute("data-resize-ready", "");
    await resize.press("Enter");
    await expect(sidebar).toHaveAttribute("data-state", "collapsed");
    await expect(content).toHaveCSS("margin", "0px");
    await resize.press("Enter");
    await expect(sidebar).toHaveAttribute("data-state", "expanded");
  });

  test("menu indicators stay clear of labels and keyboard selection works", async ({ page }) => {
    await page.goto("/components/dropdown-menu");
    await expect(page.getByRole("combobox", { name: "Skin", exact: true })).toContainText("macOS");
    const trigger = page.getByRole("button", { name: "Options", exact: true });
    await trigger.focus();
    await page.keyboard.press("Enter");
    const notifications = page.getByRole("menuitemcheckbox", { name: "Notifications", exact: true });
    await expect(notifications).toHaveAttribute("aria-checked", "true");
    const spacing = () =>
      notifications.evaluate((element) => {
        const indicator = element.querySelector("svg");
        const label = [...element.childNodes].find((node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim());
        if (!indicator || !label) throw new Error("Missing menu checkmark or label");
        const range = document.createRange();
        range.selectNode(label);
        return range.getBoundingClientRect().left - indicator.getBoundingClientRect().right;
      });
    await expect.poll(spacing, "The menu scales up as it opens").toBeGreaterThanOrEqual(3);
    await page.keyboard.press("Home");
    await page.keyboard.press("Space");
    await expect(notifications).toHaveAttribute("aria-checked", "false");
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    await expect(page.getByText("Notifications off, team", { exact: true })).toBeVisible();
  });

  for (const positioning of ["anchors", "fallback"]) {
    test(`sidebar selection and hover keep distinct fills with ${positioning}`, async ({ page }) => {
      if (positioning === "fallback") await disableAnchorSupport(page);
      await page.goto("/components/sidebar");
      await expect(page.getByRole("combobox", { name: "Skin", exact: true })).toContainText("macOS");
      const indicator = page.getByRole("combobox", { name: "Menu highlight" });
      await waitForReactHydration(indicator);
      await indicator.selectOption("none");
      const sidebar = page.getByRole("group", { name: "Sidebar", exact: true });
      const agents = sidebar.getByRole("button", { name: "Agents", exact: true });
      const workflows = sidebar.getByRole("button", { name: "Workflows", exact: true });
      await expect(agents).toHaveCSS("font-weight", "600");
      const selectedFill = await agents.evaluate((element) => getComputedStyle(element).backgroundColor);
      const restingForeground = await workflows.evaluate((element) => getComputedStyle(element).color);
      await workflows.hover();
      const hoverFill = await workflows.evaluate((element) => getComputedStyle(element).backgroundColor);
      expect(hoverFill).not.toBe(selectedFill);
      await page.evaluate(() => document.documentElement.classList.add("dark"));
      const darkFills = await Promise.all(
        [agents, workflows].map((row) => row.evaluate((element) => getComputedStyle(element).backgroundColor)),
      );
      expect(darkFills[1]).not.toBe(darkFills[0]);
      await page.evaluate(() => document.documentElement.classList.remove("dark"));
      await expect(workflows).toHaveCSS("background-color", hoverFill);
      const selectedIconColor = await agents.locator("svg").evaluate((element) => getComputedStyle(element).color);
      await expect(workflows.locator("svg")).toHaveCSS("color", selectedIconColor);

      for (const behavior of ["hover", "slide"] as const) {
        await expectSelectionEmphasisFollowsSidebarFocus(page, behavior, { selectedFill, hoverFill, restingForeground, selectedIconColor });
      }
    });
  }

  test.describe("native glass", () => {
    test("popover keeps a frosted surface and editable fields", async ({ page }) => {
      await page.goto("/components/popover");
      await expect(page.getByRole("combobox", { name: "Skin", exact: true })).toContainText("macOS");
      const trigger = page.getByRole("button", { name: "Dimensions", exact: true });
      await trigger.click();
      const popover = page.locator('[data-control-ui="popover"][data-slot="content"]');
      await expect(popover.locator("canvas")).toHaveCount(0);
      await expect(popover).not.toHaveCSS("backdrop-filter", "none");
      await expect(popover).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
      await popover.getByRole("textbox", { name: "Width", exact: true }).fill("480px");
      await expect(popover.getByRole("textbox", { name: "Width", exact: true })).toHaveValue("480px");
      await page.keyboard.press("Escape");
      await expect(trigger).toBeFocused();
    });
  });
});
