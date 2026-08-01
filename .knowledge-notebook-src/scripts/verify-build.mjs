import { readFile, stat } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..", "..");
const manualPath = resolve(root, "knowledgenotebook完整手册.html");
const html = await readFile(manualPath, "utf8");
const required = ["最终验收中心", "Android GitSync", "FSRS-6", "Knowledge Notebook Tools", "data-source-diagram"];
for (const text of required) if (!html.includes(text)) throw new Error(`manual missing: ${text}`);
if (/<(?:script|link|img)[^>]+(?:src|href)=["']https?:/iu.test(html)) throw new Error("manual contains external runtime resource");
if (!html.includes("<noscript>")) throw new Error("manual lacks no-JavaScript guidance");
if ((await stat(manualPath)).size < 100_000) throw new Error("manual is unexpectedly small");
const manifest = JSON.parse(await readFile(resolve(root, ".obsidian", "plugins", "knowledge-notebook-tools", "manifest.json"), "utf8"));
if (manifest.id !== "knowledge-notebook-tools" || manifest.isDesktopOnly !== false) throw new Error("plugin manifest mismatch");
console.log(JSON.stringify({ manualBytes: (await stat(manualPath)).size, pluginId: manifest.id, offlineResources: true }, null, 2));
