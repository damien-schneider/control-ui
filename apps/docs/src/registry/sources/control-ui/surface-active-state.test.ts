import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const BUTTON_CSS = readFileSync(new URL("./recipes/button.css", import.meta.url), "utf8");

function ruleBody(css: string, selector: string): string {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`${selector} not found`);
  return css.slice(start, css.indexOf("}", start));
}

describe("a pressed surface toggle", () => {
  const button = ruleBody(BUTTON_CSS, '.cui-button:where([data-control-family="button"][data-control="true"])');
  const surface = ruleBody(BUTTON_CSS, '.cui-button:where([data-control-family="button"][data-variant="surface"])');

  test("keeps the same rim as its unpressed siblings", () => {
    expect(button).toContain("--cui-button-active-shadow: var(--cui-button-shadow);");
    expect(surface).not.toContain("--cui-button-active-shadow");
  });

  test("keeps a full-strength label instead of a tinted one", () => {
    expect(button).toContain("--cui-button-active-foreground: var(--foreground);");
    expect(surface).not.toContain("--cui-button-active-foreground");
  });

  test("marks the selection by tinting the fill its unpressed siblings have", () => {
    expect(surface).toContain("--cui-button-active-background: color-mix(in oklab, var(--control-fill), var(--_button-tint) 8%);");
  });
});
