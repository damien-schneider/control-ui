import { expect, test } from "bun:test";
import { fileURLToPath } from "node:url";

test("the shell every page loads names no catalog entry's preview", async () => {
  const { metafile } = await Bun.build({
    entrypoints: [fileURLToPath(new URL("./client.tsx", import.meta.url))],
    metafile: true,
    packages: "external",
    splitting: true,
    target: "browser",
  });
  const modules = Object.keys(metafile?.inputs ?? {});

  expect(modules.filter((module) => module.endsWith("sidebar/nav-items.ts"))).toHaveLength(1);
  expect(modules.filter((module) => module.endsWith("catalog/preview-loaders.ts"))).toEqual([]);
});
