import { readFile, stat } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..", "..");
const manualPath = resolve(root, "knowledgenotebook完整手册.html");
const html = await readFile(manualPath, "utf8");
const required = [
  "最终验收中心",
  "客户端零工具约束",
  "Knowledge Sync",
  "FSRS-6",
  "Knowledge Notebook Tools",
  "data-source-diagram",
  "knowledge-sync-architecture",
  "knowledge-sync-workflow",
  "Markdown 与 Obsidian 语法百科",
  "四层语法与失效后的结果",
  "内部链接、alias、标题锚点与块引用",
  "属性（YAML / Properties）完整语法",
  "本 Vault 的插件语法：不要误认为原生 Markdown",
  "官方语法来源与版本核对",
  "toc-sub",
  "MathJax 不是完整 LaTeX",
  "机器学习笔记的完整公式示例",
  "流程图：方向、节点、连线与分组",
  "时序图：参与者、消息、激活与分支",
  "ER 图：实体、属性与基数",
  "范围与属性操作符",
];
for (const text of required) if (!html.includes(text)) throw new Error(`manual missing: ${text}`);
for (const forbidden of ["Android GitSync 1.8.60", "git init", "git clone", "git remote add", "ssh-keygen"]) {
  if (html.toLowerCase().includes(forbidden.toLowerCase())) throw new Error(`manual contains removed client workflow: ${forbidden}`);
}
if (/<(?:script|link|img)[^>]+(?:src|href)=["']https?:/iu.test(html)) throw new Error("manual contains external runtime resource");
if (!html.includes("<noscript>")) throw new Error("manual lacks no-JavaScript guidance");
const ids = [...html.matchAll(/\sid=["']([^"']+)["']/gu)].map((match) => match[1]);
const duplicateIds = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
if (duplicateIds.length) throw new Error(`manual contains duplicate ids: ${duplicateIds.join(", ")}`);
if ((await stat(manualPath)).size < 190_000) throw new Error("manual is unexpectedly small");
const manifest = JSON.parse(await readFile(resolve(root, ".obsidian", "plugins", "knowledge-notebook-tools", "manifest.json"), "utf8"));
if (manifest.id !== "knowledge-notebook-tools" || manifest.isDesktopOnly !== false) throw new Error("plugin manifest mismatch");
console.log(JSON.stringify({ manualBytes: (await stat(manualPath)).size, pluginId: manifest.id, offlineResources: true }, null, 2));
