import { afterAll, expect, test } from "bun:test";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { contrastAnatomyModule } from "./artifact-module";
import type { ContrastAnatomyArtifact } from "./model";

const directory = mkdtempSync(path.join(tmpdir(), "contrast-anatomy-"));
afterAll(() => rmSync(directory, { recursive: true, force: true }));

const sidebar = { attributes: { "data-control-family": "sidebar", href: "#" } };
const artifact: ContrastAnatomyArtifact = {
  version: 1,
  probes: [
    {
      knobs: { text: "--cui-badge-foreground" },
      anatomy: [sidebar, { attributes: { "data-control-family": "badge" } }],
      recipe: "badge",
      rendersText: true,
      state: false,
      route: "/components/badge",
    },
    {
      knobs: { text: "--cui-kbd-foreground" },
      anatomy: [sidebar],
      recipe: "kbd",
      rendersText: true,
      state: false,
      route: "/components/kbd",
    },
  ],
  uncovered: ["--cui-tree-foreground"],
};

test("the module evaluates back to the artifact and writes a shared ancestor once", async () => {
  const source = contrastAnatomyModule(artifact);
  const modulePath = path.join(directory, "anatomy.ts");
  writeFileSync(modulePath, source);
  const { generatedContrastAnatomy } = await import(modulePath);
  expect(generatedContrastAnatomy).toEqual(artifact);
  expect(source.match(/"sidebar"/g)).toHaveLength(1);
});
