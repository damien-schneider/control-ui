import path from "node:path";

const repositoryRoot = path.resolve(process.cwd(), "../..");
const biome = path.join(repositoryRoot, "node_modules/.bin/biome");

export function formatGeneratedTypeScript(filePath: string, source: string): string {
  const result = Bun.spawnSync({
    cmd: [biome, "format", "--stdin-file-path", path.join("apps/docs", filePath)],
    cwd: repositoryRoot,
    stdin: new TextEncoder().encode(source),
    stdout: "pipe",
    stderr: "pipe",
  });
  if (result.exitCode !== 0) throw new Error(result.stderr.toString());
  return result.stdout.toString();
}

const fileBoundary = "// next generated file\n";

/** Formats small modules in one Biome process: starting it once per file costs far more than the formatting. */
export function formatGeneratedTypeScriptModules(sources: ReadonlyMap<string, string>): Map<string, string> {
  const paths = [...sources.keys()];
  if (paths.length === 0) return new Map();
  const formatted = formatGeneratedTypeScript(paths[0], [...sources.values()].join(`\n${fileBoundary}`)).split(fileBoundary);
  if (formatted.length !== paths.length) throw new Error("A generated module contains the boundary comment that separates modules.");
  return new Map(paths.map((filePath, index) => [filePath, `${formatted[index].trim()}\n`]));
}
