import { expect, type Locator, test } from "@playwright/test";
import { waitForReactHydration } from "./browser-test-helpers";

async function waitForSidebarHydration(resizeHandle: Locator) {
  await expect(resizeHandle).toHaveAttribute("data-resize-ready", "");
}

test("sidebar keyboard resize updates and persists the wrapper width", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/components/code-diff");
  await page.evaluate(() => localStorage.removeItem("control-ui-docs:sidebar-width"));
  await page.reload();

  const resizeHandle = page.getByRole("separator", { name: /Resize sidebar/ });
  const wrapper = page.locator('[data-control-ui="sidebar"][data-slot="wrapper"]');
  await waitForSidebarHydration(resizeHandle);
  await resizeHandle.focus();
  await resizeHandle.press("End");

  await expect(resizeHandle).toHaveAttribute("aria-valuenow", "420");
  await expect(wrapper).toHaveCSS("--sidebar-width", "420px");

  await page.reload();
  await expect(wrapper).toHaveCSS("--sidebar-width", "420px");
});

test("stored widths outside the shared limits are clamped", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/components/code-diff");
  await page.evaluate(() => localStorage.setItem("control-ui-docs:sidebar-width", "9000"));
  await page.reload();
  const rail = page.getByRole("separator", { name: "Resize sidebar", exact: true });
  await expect(rail).toHaveAttribute("aria-valuenow", "420");
  await expect(page.locator('[data-control-ui="sidebar"][data-slot="container"]')).toHaveCSS("width", "420px");
});

test("collapsed state survives reload", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/components/code-diff");

  const sidebarRoot = page.locator('[data-control-ui="sidebar"][data-slot="root"].peer');
  const resizeHandle = page.getByRole("separator", { name: /Resize sidebar/ });
  await waitForSidebarHydration(resizeHandle);
  await resizeHandle.focus();
  await resizeHandle.press("Enter");
  await expect(sidebarRoot).toHaveAttribute("data-state", "collapsed");
  await expect.poll(async () => (await page.context().cookies()).find((cookie) => cookie.name === "sidebar_state")?.value).toBe("false");

  await page.reload();
  await expect(sidebarRoot).toHaveAttribute("data-state", "collapsed");
  await expect(page.locator('[data-control-ui="sidebar"][data-slot="inner"]')).toHaveAttribute("inert", "");
  const navigationLink = page.locator("[data-docs-sidebar-navigation]").getByRole("link", { name: "Install", exact: true });
  await navigationLink.evaluate((link) => link.focus());
  await expect(navigationLink).not.toBeFocused();
});

test("saved collapse and width reach the first paint, before any hydration", async ({ page, context }) => {
  await context.addCookies([{ name: "sidebar_state", value: "false", url: "http://127.0.0.1:3000" }]);
  await context.addInitScript(() => localStorage.setItem("control-ui-docs:sidebar-width", "320"));
  await page.route("**/*", (route) => (route.request().resourceType() === "script" ? route.abort() : route.continue()));
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/components/code-diff");

  await expect(page.locator('[data-control-ui="sidebar"][data-slot="root"].peer')).toHaveAttribute("data-state", "collapsed");
  await expect(page.locator('[data-control-ui="sidebar"][data-slot="wrapper"]')).toHaveCSS("--sidebar-width", "320px");

  const container = await page.locator('[data-control-ui="sidebar"][data-slot="container"]').boundingBox();
  expect(container).not.toBeNull();
  expect((container?.x ?? 0) + (container?.width ?? 0)).toBeLessThanOrEqual(0);
});

test("restoring the saved sidebar hydrates without mismatch warnings", async ({ page, context }) => {
  await context.addCookies([{ name: "sidebar_state", value: "false", url: "http://127.0.0.1:3000" }]);
  await context.addInitScript(() => localStorage.setItem("control-ui-docs:sidebar-width", "320"));
  const pageErrors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") pageErrors.push(message.text());
  });
  page.on("pageerror", (error) => pageErrors.push(String(error)));
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/components/sidebar");

  const shellSidebar = page.locator('[data-control-ui="sidebar"][data-slot="root"].peer').first();
  await waitForSidebarHydration(shellSidebar.getByRole("separator", { name: /Resize sidebar/ }));
  await expect(shellSidebar).toHaveAttribute("data-state", "collapsed");
  expect(pageErrors.filter((error) => /hydrat/i.test(error))).toEqual([]);
});

test("drag collapse restores the committed width and drag expand tracks the pointer", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/components/code-diff");

  const sidebarRoot = page.locator('[data-control-ui="sidebar"][data-slot="root"].peer');
  const resizeHandle = page.getByRole("separator", { name: /Resize sidebar/ });
  const wrapper = page.locator('[data-control-ui="sidebar"][data-slot="wrapper"]');
  const sidebarContainer = page.locator('[data-control-ui="sidebar"][data-slot="container"]');
  await waitForSidebarHydration(resizeHandle);
  await resizeHandle.focus();
  await resizeHandle.press("End");
  await expect(sidebarContainer).toHaveCSS("width", "420px");

  await resizeHandle.hover();
  await page.mouse.down();
  await page.mouse.move(100, 450);
  await expect(resizeHandle).toHaveAttribute("data-resizing", "true");
  await expect(sidebarRoot).toHaveAttribute("data-state", "collapsed");
  await page.mouse.up();
  await expect(sidebarRoot).toHaveAttribute("data-state", "collapsed");

  await resizeHandle.press("Enter");
  await expect(sidebarRoot).toHaveAttribute("data-state", "expanded");
  await expect(wrapper).toHaveCSS("--sidebar-width", "420px");
  await expect(resizeHandle).toHaveAttribute("aria-valuenow", "420");

  await resizeHandle.press("Enter");
  await expect(sidebarRoot).toHaveAttribute("data-state", "collapsed");
  await expect
    .poll(async () => {
      const bounds = await sidebarContainer.boundingBox();
      if (!bounds) throw new Error("Sidebar container is not rendered");
      return bounds.x + bounds.width;
    })
    .toBeLessThanOrEqual(0);
  await resizeHandle.hover();
  await page.mouse.down();
  await page.mouse.move(300, 450);
  await page.mouse.up();

  await expect(sidebarRoot).toHaveAttribute("data-state", "expanded");
  await expect(wrapper).toHaveCSS("--sidebar-width", "300px");
  await expect(resizeHandle).toHaveAttribute("aria-valuenow", "300");
});

test("drag width is measured from the sidebar's own edge when it sits beside another column", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/components/code-diff");
  await page.addStyleTag({
    content:
      '[data-control-ui="sidebar"][data-slot="root"].peer { margin-inline-start: 80px; } [data-control-ui="sidebar"][data-slot="container"] { left: 80px !important; }',
  });

  const resizeHandle = page.getByRole("separator", { name: /Resize sidebar/ });
  const wrapper = page.locator('[data-control-ui="sidebar"][data-slot="wrapper"]');
  await waitForSidebarHydration(resizeHandle);
  await resizeHandle.hover();
  await page.mouse.down();
  await page.mouse.move(380, 450);
  await page.mouse.up();

  await expect(wrapper).toHaveCSS("--sidebar-width", "300px");
});

test("switching to the mobile sidebar aborts an active resize gesture", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/components/code-diff");

  const resizeHandle = page.getByRole("separator", { name: /Resize sidebar/ });
  const sidebarRoot = page.locator('[data-control-ui="sidebar"][data-slot="root"].peer');
  const resizeShield = page.locator('[data-control-ui="sidebar"][data-slot="resize-shield"]');
  await waitForSidebarHydration(resizeHandle);

  await resizeHandle.hover();
  await page.mouse.down();
  await page.mouse.move(300, 450);
  await expect(resizeHandle).toHaveAttribute("data-resizing", "true");
  await expect(resizeShield).toHaveCSS("cursor", "col-resize");
  for (const part of ["gap", "container", "inner"]) {
    await expect(sidebarRoot.locator(`[data-control-ui="sidebar"][data-slot="${part}"]`)).toHaveCSS("transition-duration", "0s");
  }

  await page.setViewportSize({ width: 800, height: 900 });
  await expect(resizeHandle).toHaveCount(0);
  await expect(resizeShield).toHaveCount(0);
  await page.mouse.up();
});

test("sidebar shortcut moves focus out of collapsed navigation", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/components/code-diff");

  const activeLink = page.locator("[data-docs-sidebar-navigation]").getByRole("link", { name: "Install", exact: true });
  const resizeHandle = page.getByRole("separator", { name: /Resize sidebar/ });
  const sidebarRoot = page.locator('[data-control-ui="sidebar"][data-slot="root"].peer');
  await waitForSidebarHydration(resizeHandle);
  await activeLink.focus();
  await page.keyboard.press("Control+b");

  await expect(sidebarRoot).toHaveAttribute("data-state", "collapsed");
  await expect(resizeHandle).toBeFocused();
});

test("committed width and collapsed state survive a skin remount", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/components/code-diff");

  const sidebarRoot = page.locator('[data-control-ui="sidebar"][data-slot="root"].peer:has([data-docs-sidebar-navigation])');
  const resizeHandle = sidebarRoot.getByRole("separator", { name: /Resize sidebar/ });
  const wrapper = page.locator('[data-docs-shell][data-control-ui="sidebar"][data-slot="wrapper"]');
  await waitForSidebarHydration(resizeHandle);
  await resizeHandle.focus();
  await resizeHandle.press("End");
  await expect(wrapper).toHaveCSS("--sidebar-width", "420px");

  await page.getByRole("combobox", { name: "Skin", exact: true }).click();
  await page.getByRole("option", { name: "Cuicui", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-skin", "cuicui");
  await expect(wrapper).toHaveCSS("--sidebar-width", "420px");

  await resizeHandle.focus();
  await resizeHandle.press("Enter");
  await expect(sidebarRoot).toHaveAttribute("data-state", "collapsed");

  await page.goto("/theme-editor");
  await expect(page.locator("html")).toHaveAttribute("data-skin", "cuicui");
  await expect(sidebarRoot).toHaveAttribute("data-state", "collapsed");

  const docsTrigger = page.getByRole("button", { name: "Toggle sidebar", exact: true });
  await waitForReactHydration(docsTrigger);
  await docsTrigger.click();
  await expect(sidebarRoot).toHaveAttribute("data-state", "expanded");
  await expect(wrapper).toHaveCSS("--sidebar-width", "420px");
  await expect(resizeHandle).toHaveAttribute("aria-valuenow", "420");
});

test("persisted desktop collapse leaves the mobile drawer interactive", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/components/code-diff");
  const resizeHandle = page.getByRole("separator", { name: /Resize sidebar/ });
  await waitForSidebarHydration(resizeHandle);
  await resizeHandle.focus();
  await resizeHandle.press("Enter");

  await page.setViewportSize({ width: 800, height: 900 });
  await page.reload();
  const trigger = page.getByRole("button", { name: "Menu", exact: true });
  await waitForReactHydration(trigger);
  await expect(trigger).not.toHaveAttribute("aria-controls", /.+/);
  await trigger.click();

  const sidebarNavigation = page.locator("[data-docs-sidebar-navigation]");
  await expect(sidebarNavigation).toBeVisible();
  await expect(sidebarNavigation.getByRole("link", { name: "Install", exact: true })).toBeEnabled();
});

test("sidebar inset confines wide content to the remaining panel", async ({ page }) => {
  await page.goto("/components/sidebar");
  for (const name of ["Sidebar", "Floating", "Inset"]) {
    const preview = page.getByRole("group", { name, exact: true });
    const panel = preview.locator('[data-slot="inset"]');
    await expect(panel).toBeVisible();
    const bounds = await panel.evaluate((element) => {
      const container = element.parentElement;
      if (!container) throw new Error("Sidebar preview container missing");
      const wide = document.createElement("pre");
      wide.textContent = "unbroken-".repeat(200);
      element.append(wide);
      const measured = { panel: element.getBoundingClientRect().right, container: container.getBoundingClientRect().right };
      wide.remove();
      return measured;
    });
    expect(bounds.panel).toBeLessThanOrEqual(bounds.container);
  }
});

test("sidebar buttons align stretched labels with the start of their content", async ({ page }) => {
  await page.goto("/components/sidebar");
  const sidebar = page.getByRole("group", { name: "Sidebar", exact: true });
  const label = sidebar.getByRole("button", { name: "Settings", exact: true }).locator("span");
  await expect(label).toHaveCSS("text-align", "start");
  const offset = await label.evaluate((element) => {
    const range = document.createRange();
    range.selectNodeContents(element);
    return range.getBoundingClientRect().left - element.getBoundingClientRect().left;
  });
  expect(Math.abs(offset)).toBeLessThanOrEqual(1);
});

test("dragging the rail with a pointer focuses it without a keyboard focus ring", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/components/code-diff");
  const resizeHandle = page.getByRole("separator", { name: /Resize sidebar/ });
  await waitForSidebarHydration(resizeHandle);
  const box = await resizeHandle.boundingBox();
  if (!box) throw new Error("Resize handle must be visible");
  await page.mouse.move(box.x + box.width / 2, 450);
  await page.mouse.down();
  await page.mouse.move(box.x + 40, 450, { steps: 5 });
  await expect(resizeHandle).toHaveAttribute("data-resizing", "true");
  await page.mouse.up();

  await expect(resizeHandle).toBeFocused();
  expect(await resizeHandle.evaluate((rail) => rail.matches(":focus-visible"))).toBe(false);
  await expect(resizeHandle).toHaveCSS("outline-style", "none");
});
