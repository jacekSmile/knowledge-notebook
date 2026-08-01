import { readdir, readFile, stat } from "node:fs/promises";
import { extname, relative, resolve, sep } from "node:path";

const vault = resolve(import.meta.dirname, "..", "..");
const ignoredParts = new Set([".git", "node_modules", "build", "test-results", "playwright-report"]);
const files = [];
async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (ignoredParts.has(entry.name)) continue;
    const full = resolve(directory, entry.name);
    if (entry.isDirectory()) await walk(full); else files.push(full);
  }
}
await walk(vault);
const rel = (path) => relative(vault, path).split(sep).join("/");
const paths = files.map(rel);

const forbidden = [
  /^\.trash\//u,
  /\/obsidian-git\//u,
  /translate\.config\.json$/u,
  /workspace(?:-mobile)?\.json$/u,
  /(?:device-cache|recovery)\//u,
  /\.(?:mp3|pem|key)$/iu,
];
for (const path of paths) for (const pattern of forbidden) if (pattern.test(path)) throw new Error(`forbidden artifact: ${path}`);

let jsonCount = 0;
for (const file of files.filter((path) => extname(path).toLowerCase() === ".json")) {
  JSON.parse(await readFile(file, "utf8")); jsonCount += 1;
}

for (const configDir of [".obsidian", ".obsidian-mobile"]) {
  const enabled = JSON.parse(await readFile(resolve(vault, configDir, "community-plugins.json"), "utf8"));
  for (const id of enabled) {
    const manifestPath = resolve(vault, configDir, "plugins", id, "manifest.json");
    const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
    if (manifest.id !== id) throw new Error(`${configDir}: manifest mismatch for ${id}`);
  }
  if (enabled.includes("obsidian-git") || enabled.includes("obsidian-linter")) throw new Error(`${configDir}: removed plugin still enabled`);
}

const desktopSrs = JSON.parse(await readFile(resolve(vault, ".obsidian/plugins/obsidian-spaced-repetition/data.json"), "utf8"));
const mobileSrs = JSON.parse(await readFile(resolve(vault, ".obsidian-mobile/plugins/obsidian-spaced-repetition/data.json"), "utf8"));
for (const key of ["algorithm", "dataStore", "cardCommentOnSameLine", "singleLineCardSeparator", "singleLineReversedCardSeparator", "multilineCardSeparator", "multilineReversedCardSeparator", "fsrsDesiredRetention"]) {
  if (desktopSrs.settings[key] !== mobileSrs.settings[key]) throw new Error(`SRS mismatch: ${key}`);
}
if (desktopSrs.settings.algorithm !== "FSRS" || desktopSrs.settings.dataStore !== "NOTES" || desktopSrs.settings.cardCommentOnSameLine !== false) throw new Error("SRS canonical settings invalid");
if (Object.keys(desktopSrs.scheduleData.cardSchedules).length || Object.keys(mobileSrs.scheduleData.cardSchedules).length) throw new Error("unexpected card schedule database state");

const markdown = files.filter((path) => extname(path).toLowerCase() === ".md");
const byBase = new Map();
for (const file of markdown) {
  const text = await readFile(file, "utf8");
  if (text && !text.endsWith("\n")) throw new Error(`missing final newline: ${rel(file)}`);
  if (/^(?:<<<<<<<|=======|>>>>>>>)(?: .*)?$/mu.test(text)) throw new Error(`conflict marker: ${rel(file)}`);
  const base = rel(file).replace(/^.*\//u, "").replace(/\.md$/iu, "");
  byBase.set(base, [...(byBase.get(base) ?? []), rel(file)]);
}
let links = 0;
for (const file of markdown) {
  const text = await readFile(file, "utf8");
  for (const match of text.matchAll(/!?\[\[([^\]|#]+)(?:#[^\]|]+)?(?:\|[^\]]+)?\]\]/gu)) {
    const target = match[1].trim().replace(/\.md$/iu, ""); links += 1;
    if (!byBase.has(target) && !paths.includes(`${target}.md`)) throw new Error(`unresolved wiki link in ${rel(file)}: ${target}`);
  }
}

for (const dataPath of [".obsidian/plugins/quickadd/data.json", ".obsidian-mobile/plugins/quickadd/data.json"]) {
  const data = JSON.parse(await readFile(resolve(vault, dataPath), "utf8"));
  for (const choice of data.choices) if (choice.templatePath && !paths.includes(choice.templatePath)) throw new Error(`missing QuickAdd template: ${choice.templatePath}`);
}

const customRuntime = await readFile(resolve(vault, ".obsidian/plugins/knowledge-notebook-tools/main.js"), "utf8");
if (/require\(["'](?:fs|electron|child_process)["']\)/u.test(customRuntime)) throw new Error("custom plugin contains desktop-only runtime dependency");
if (/_processReview|\.click\(\).*SRS|card_id/iu.test(customRuntime)) throw new Error("custom plugin crosses SRS boundary");

const textExtensions = new Set([".md", ".json", ".ts", ".mjs", ".html", ".css", ".txt"]);
const secretPatterns = [
  /-----BEGIN (?:OPENSSH|RSA|EC|DSA) PRIVATE KEY-----/u,
  /\b(?:api[_-]?key|token|password|secret)\s*[:=]\s*["'][A-Za-z0-9_\-]{16,}["']/iu,
];
for (const file of files) {
  const info = await stat(file);
  if (info.size > 10 * 1024 * 1024) throw new Error(`large file over 10 MiB: ${rel(file)}`);
  if (!textExtensions.has(extname(file).toLowerCase()) || rel(file).endsWith("verify-vault.mjs")) continue;
  const text = await readFile(file, "utf8");
  if (secretPatterns.some((pattern) => pattern.test(text))) throw new Error(`possible secret: ${rel(file)}`);
}

const html = await readFile(resolve(vault, "knowledgenotebook完整手册.html"), "utf8");
if (/<(?:script|link|img)[^>]+(?:src|href)=["']https?:/iu.test(html)) throw new Error("manual has external runtime resource");
for (const anchor of html.matchAll(/href=["']#([^"']+)["']/gu)) if (!html.includes(`id="${anchor[1]}"`)) throw new Error(`manual anchor missing: ${anchor[1]}`);

console.log(JSON.stringify({ files: files.length, json: jsonCount, markdown: markdown.length, wikiLinks: links, algorithm: "FSRS-6", dataStore: "NOTES", forbiddenArtifacts: 0 }, null, 2));
