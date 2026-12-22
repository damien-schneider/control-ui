import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { collectKnobFamilies, type KnobDoc } from "./knob-contracts/collect";

const checkOnly = process.argv.includes("--check");
const outPath = path.join(process.cwd(), "../../.vscode/control-ui.css-data.json");

function customDataProperty(family: string, { name, syntax, initialValue }: KnobDoc) {
  const fallback = initialValue ? `, fallback ${initialValue}` : "";
  return {
    name,
    description: `Control UI ${family} knob — registered syntax ${syntax}${fallback}. Re-value it under [data-skin] or per instance via style.`,
    ...(syntax === "*" ? {} : { syntax }),
  };
}

const properties = collectKnobFamilies()
  .flatMap((family) => family.knobs.map((knob) => customDataProperty(family.id, knob)))
  .sort((left, right) => left.name.localeCompare(right.name));
const output = `${JSON.stringify({ version: 1.1, properties }, null, 2)}\n`;

if (checkOnly) {
  if (!existsSync(outPath) || readFileSync(outPath, "utf8") !== output) {
    console.error("CSS custom data is out of date — run `bun run sync:cssdata`.");
    process.exit(1);
  }
  console.log("CSS custom data is in sync.");
} else {
  mkdirSync(path.dirname(outPath), { recursive: true });
  writeFileSync(outPath, output);
  console.log(`CSS custom data generated (${properties.length} knobs) in .vscode/control-ui.css-data.json`);
}
