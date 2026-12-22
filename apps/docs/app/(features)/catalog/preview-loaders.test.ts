import { expect, test } from "bun:test";
import { allPreviewTargets } from "@/app/(features)/components/preview-targets";

test("every catalog preview loads through preview-loaders, so no page bundles the examples it does not show", async () => {
  const loaders = new Set<unknown>(Object.values(await import("./preview-loaders")));
  const bundledIntoEveryPage = allPreviewTargets().filter((target) => !loaders.has(target.preview.load));

  expect(bundledIntoEveryPage.map((target) => target.key)).toEqual([]);
});
