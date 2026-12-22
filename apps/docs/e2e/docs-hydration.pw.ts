import { expect, test } from "@playwright/test";
import { SETUP_STORAGE_KEY, serializeSetupIntegration } from "@/app/(features)/client/setup-preference-storage";
import { THEME_EDITOR_STORAGE_KEY } from "@/components/theme";
import { waitForReactHydration } from "./browser-test-helpers";

const EXAMPLE_CHUNK_DELAY_MS = 600;

test("a page keeps its server-rendered article while its examples load, whatever the visitor saved", async ({ page, baseURL }) => {
  const route = "/components/button";
  const serverHtml = await (await page.request.get(`${baseURL}${route}`)).text();
  await page.route("**/_next/static/chunks/**", async (request) => {
    const { pathname } = new URL(request.request().url());
    if (!serverHtml.includes(pathname)) await new Promise((resolve) => setTimeout(resolve, EXAMPLE_CHUNK_DELAY_MS));
    await request.continue();
  });
  await page.addInitScript(
    ({ themeKey, setupKey, setup }) => {
      localStorage.setItem(themeKey, JSON.stringify({ skin: "linear" }));
      localStorage.setItem(setupKey, setup);
      document.addEventListener("DOMContentLoaded", () => document.querySelector(".docs-article")?.setAttribute("data-from-server", ""));
    },
    { themeKey: THEME_EDITOR_STORAGE_KEY, setupKey: SETUP_STORAGE_KEY, setup: serializeSetupIntegration(null, "ai-sdk") },
  );
  await page.goto(route);
  await waitForReactHydration(page.getByRole("tab", { name: "Preview", exact: true }).first());
  await expect(page.locator(".docs-article")).toHaveAttribute("data-from-server", "");
  await expect(page.locator("html")).toHaveAttribute("data-skin", "linear");
});
