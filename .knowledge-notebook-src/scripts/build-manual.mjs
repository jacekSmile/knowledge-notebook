import { build } from "esbuild";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const temp = resolve(root, "build", "manual-app.js");
await mkdir(resolve(root, "build"), { recursive: true });
await build({
  entryPoints: [resolve(root, "manual", "scripts", "app.ts")],
  outfile: temp,
  bundle: true,
  minify: true,
  format: "iife",
  platform: "browser",
  target: ["chrome90", "firefox90", "safari15"],
  legalComments: "none",
});
const [content, styles, script] = await Promise.all([
  readFile(resolve(root, "manual", "content", "manual.html"), "utf8"),
  readFile(resolve(root, "manual", "styles", "manual.css"), "utf8"),
  readFile(temp, "utf8"),
]);
const html = `<!doctype html>\n<html lang="zh-CN">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<meta name="color-scheme" content="light dark">\n<title>Knowledge Notebook 完整手册</title>\n<style>${styles}</style>\n</head>\n<body>\n${content}\n<script>${script}</script>\n</body>\n</html>\n`;
await writeFile(resolve(root, "..", "knowledgenotebook完整手册.html"), html, "utf8");
