import { afterEach, describe, expect, test } from "bun:test";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("./fix-css-imports.mjs", import.meta.url));
const apps: string[] = [];

afterEach(() => {
  for (const app of apps.splice(0)) rmSync(app, { recursive: true, force: true });
});

function repairEntry(lines: string[]) {
  const app = mkdtempSync(path.join(tmpdir(), "control-ui-imports-"));
  apps.push(app);
  const controlUi = path.join(app, "src/components/control-ui");
  mkdirSync(path.join(controlUi, "scripts"), { recursive: true });
  mkdirSync(path.join(controlUi, "styles"));
  copyFileSync(script, path.join(controlUi, "scripts/fix-css-imports.mjs"));
  for (const stylesheet of ["theme.css", "skin.css"]) writeFileSync(path.join(controlUi, "styles", stylesheet), "");
  writeFileSync(path.join(app, "src/brand.control-ui-theme.css"), "");
  writeFileSync(path.join(app, "components.json"), JSON.stringify({ tailwind: { css: "src/app.css" } }));
  const entry = path.join(app, "src/app.css");
  writeFileSync(entry, `${lines.join("\n")}\n`);
  const result = Bun.spawnSync(["node", path.join(controlUi, "scripts/fix-css-imports.mjs")]);
  return { exitCode: result.exitCode, css: readFileSync(entry, "utf8").trim().split("\n") };
}

describe("fix-css-imports", () => {
  test("folds a re-appended canonical import onto the wired one", () => {
    const repaired = repairEntry([
      '@import "tailwindcss";',
      '@import "./components/control-ui/styles/theme.css";',
      '@import "../components/control-ui/styles/theme.css";',
    ]);
    expect(repaired).toEqual({ exitCode: 0, css: ['@import "tailwindcss";', '@import "./components/control-ui/styles/theme.css";'] });
  });

  test("folds onto imports a formatter rewrote to single quotes and keeps the theme last", () => {
    const repaired = repairEntry([
      "@import 'tailwindcss';",
      "@import './components/control-ui/styles/theme.css';",
      "@import './components/control-ui/styles/skin.css';",
      "@import './brand.control-ui-theme.css';",
      '@import "../components/control-ui/styles/theme.css";@import "../components/control-ui/styles/skin.css";',
    ]);
    expect(repaired).toEqual({
      exitCode: 0,
      css: [
        "@import 'tailwindcss';",
        "@import './components/control-ui/styles/theme.css';",
        "@import './components/control-ui/styles/skin.css';",
        "@import './brand.control-ui-theme.css';",
      ],
    });
  });

  test("reports an import that resolves to no file", () => {
    expect(repairEntry(["@import './missing.css';"]).exitCode).toBe(1);
  });
});
