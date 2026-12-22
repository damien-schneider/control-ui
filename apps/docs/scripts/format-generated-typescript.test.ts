import { expect, test } from "bun:test";
import { formatGeneratedTypeScript, formatGeneratedTypeScriptModules } from "./format-generated-typescript";

test("formatting modules together gives each one the output it gets alone", () => {
  const sources = new Map([
    ["src/short.ts", '// Generated.\nexport const shortKnobs=["--a"] as const;\n'],
    [
      "src/long.ts",
      `// Generated.\nexport const longKnobs=[${Array.from({ length: 20 }, (_, index) => `"--knob-${index}"`).join(",")}] as const;\n`,
    ],
    ["src/empty.ts", "// Generated.\nexport const emptyKnobs=[] as const;\n"],
  ]);
  expect(formatGeneratedTypeScriptModules(sources)).toEqual(
    new Map([...sources].map(([filePath, source]) => [filePath, formatGeneratedTypeScript(filePath, source)])),
  );
});
