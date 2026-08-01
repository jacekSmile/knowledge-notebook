import { build } from "esbuild";
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const pluginOutputs = [
  resolve(root, "..", ".obsidian", "plugins", "knowledge-notebook-tools"),
  resolve(root, "..", ".obsidian-mobile", "plugins", "knowledge-notebook-tools"),
];
const buildOut = resolve(root, "build");
for (const output of pluginOutputs) await mkdir(output, { recursive: true });
await mkdir(buildOut, { recursive: true });
await build({
  entryPoints: [resolve(root, "plugin", "src", "main.ts")],
  outfile: resolve(pluginOutputs[0], "main.js"),
  bundle: true,
  external: ["obsidian", "electron", "@codemirror/*"],
  format: "cjs",
  platform: "browser",
  target: "es2020",
  sourcemap: false,
  treeShaking: true,
  legalComments: "none",
});
const runtimePath = resolve(pluginOutputs[0], "main.js");
const runtime = await readFile(runtimePath, "utf8");
await writeFile(
  runtimePath,
  runtime.replace(/\r\n?/g, "\n").replace(/[ \t]+$/gm, "").replace(/\n*$/, "\n"),
  "utf8",
);
await build({
  entryPoints: [resolve(root, "plugin", "src", "test-entry.ts")],
  outfile: resolve(buildOut, "test-entry.mjs"),
  bundle: true,
  external: ["obsidian"],
  format: "esm",
  platform: "node",
  target: "node20",
  sourcemap: false,
});
for (const output of pluginOutputs) {
  if (output !== pluginOutputs[0]) await copyFile(resolve(pluginOutputs[0], "main.js"), resolve(output, "main.js"));
  for (const name of ["manifest.json", "versions.json", "styles.css"]) {
    await copyFile(resolve(root, "plugin", name), resolve(output, name));
  }
}
