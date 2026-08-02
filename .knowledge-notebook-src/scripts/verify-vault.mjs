import { readdir, readFile, stat } from "node:fs/promises";
import { extname, relative, resolve, sep } from "node:path";

const vault = process.env.KNOWLEDGE_NOTEBOOK_VAULT_ROOT
  ? resolve(process.env.KNOWLEDGE_NOTEBOOK_VAULT_ROOT)
  : resolve(import.meta.dirname, "..", "..");
const ignoredParts = new Set([".git", "node_modules", "build", "test-results", "playwright-report"]);
const rel = (path) => relative(vault, path).split(sep).join("/");
const runtimeIgnored = /^(?:\.obsidian(?:-mobile)?\/plugins\/knowledge-notebook-tools\/(?:device-cache|recovery)(?:\/|$)|\.obsidian(?:-mobile)?\/workspace(?:-mobile)?\.json$)/u;
const files = [];
async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (ignoredParts.has(entry.name)) continue;
    const full = resolve(directory, entry.name);
    if (runtimeIgnored.test(rel(full))) continue;
    if (entry.isDirectory()) await walk(full); else files.push(full);
  }
}
await walk(vault);
const paths = files.map(rel);
const sourceCheckout = paths.includes(".knowledge-notebook-src/package.json");

const forbidden = [
  /^\.trash\//u,
  /\/obsidian-git\//u,
  /translate\.config\.json$/u,
  /\.(?:mp3|pem|key)$/iu,
];
for (const path of paths) for (const pattern of forbidden) if (pattern.test(path)) throw new Error(`forbidden artifact: ${path}`);
for (const documentation of ["10 System/Architecture.md", "10 System/Recovery.md", "10 System/Third-Party.md", "10 System/Validation.md"]) {
  if (paths.includes(documentation)) throw new Error(`Vault documentation must live in the HTML manual: ${documentation}`);
}
if (!sourceCheckout && paths.includes("README.md")) throw new Error("A release Base must not contain the GitHub README");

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
  for (const requiredPlugin of ["knowledge-sync", "knowledge-notebook-tools", "read-only-view", "obsidian-spaced-repetition"]) {
    if (!enabled.includes(requiredPlugin)) throw new Error(`${configDir}: required plugin is not enabled: ${requiredPlugin}`);
  }
  if (!sourceCheckout && paths.includes(`${configDir}/plugins/knowledge-sync/data.json`)) throw new Error(`${configDir}: Base contains a Knowledge Sync device identity`);
  const appearance = JSON.parse(await readFile(resolve(vault, configDir, "appearance.json"), "utf8"));
  if (appearance.theme !== "obsidian" || appearance.accentColor !== "#82aaff") throw new Error(`${configDir}: original Tokyo Night base appearance changed`);
  if (appearance.enabledCssSnippets?.length !== 1 || appearance.enabledCssSnippets[0] !== "tokyonight-moon-nvim") throw new Error(`${configDir}: Tokyo Night snippet is not the sole enabled appearance snippet`);
  const app = JSON.parse(await readFile(resolve(vault, configDir, "app.json"), "utf8"));
  if (app.readableLineLength !== true) throw new Error(`${configDir}: controlled wide editor layout requires readableLineLength`);
}

const readOnlyPages = [
  "Home.md",
  "01 Programming/Programming MOC.md",
  "02 Research/Research MOC.md",
  "03 English/English MOC.md",
  "04 Projects/Projects MOC.md",
  "05 Reference/Reference MOC.md",
  "09 Review/Review Hub.md",
  "11 Blog/Blog MOC.md",
];
for (const configDir of [".obsidian", ".obsidian-mobile"]) {
  const data = JSON.parse(await readFile(resolve(vault, configDir, "plugins/read-only-view/data.json"), "utf8"));
  if (data.enabled !== true || data.useGlobPatterns !== false || data.caseSensitive !== true || data.excludeRules?.length) throw new Error(`${configDir}: Read Only View policy mismatch`);
  if (JSON.stringify(data.includeRules) !== JSON.stringify(readOnlyPages)) throw new Error(`${configDir}: Read Only View pages mismatch`);
}

const desktopTheme = await readFile(resolve(vault, ".obsidian/snippets/tokyonight-moon-nvim.css"), "utf8");
const mobileTheme = await readFile(resolve(vault, ".obsidian-mobile/snippets/tokyonight-moon-nvim.css"), "utf8");
for (const requiredStyle of ["--kn-line-ratio: 94%;", "--kn-line-max: 90rem;", "body:not(.is-mobile) .status-bar", "width: 100%;"]) {
  if (!desktopTheme.includes(requiredStyle) || !mobileTheme.includes(requiredStyle)) throw new Error(`Tokyo Night layout rule missing: ${requiredStyle}`);
}
for (const pillStyle of [".multi-select-pill-content", ".multi-select-pill-remove-button", "align-items: center;"]) {
  if (!desktopTheme.includes(pillStyle) || !mobileTheme.includes(pillStyle)) throw new Error(`metadata pill alignment rule missing: ${pillStyle}`);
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
  const lines = text.split(/\r?\n/u);
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index] ?? "";
    if (/^\s*[-+*]\S/u.test(line) && !/^\s*-{3,}\s*$/u.test(line)) throw new Error(`list marker missing required space: ${rel(file)}:${index + 1}`);
    if (/^#{1,6}[^#\s]/u.test(line)) throw new Error(`heading marker missing required space: ${rel(file)}:${index + 1}`);
  }
  if ((text.match(/^```/gmu)?.length ?? 0) % 2 !== 0) throw new Error(`unbalanced fenced code block: ${rel(file)}`);
  if ((text.match(/<!-- kn-format: off -->/gu)?.length ?? 0) !== (text.match(/<!-- kn-format: on -->/gu)?.length ?? 0)) throw new Error(`unbalanced format guard: ${rel(file)}`);
  const base = rel(file).replace(/^.*\//u, "").replace(/\.md$/iu, "");
  byBase.set(base, [...(byBase.get(base) ?? []), rel(file)]);
}

for (const page of ["Home.md", "01 Programming/Programming MOC.md", "02 Research/Research MOC.md", "03 English/English MOC.md", "04 Projects/Projects MOC.md", "05 Reference/Reference MOC.md", "09 Review/Review Hub.md", "11 Blog/Blog MOC.md"]) {
  const lines = (await readFile(resolve(vault, page), "utf8")).split(/\r?\n/u);
  let inFrontmatter = false;
  let inFence = false;
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index] ?? "";
    if (index === 0 && line === "---") { inFrontmatter = true; continue; }
    if (inFrontmatter) { if (line === "---") inFrontmatter = false; continue; }
    if (line.startsWith("```")) { inFence = !inFence; continue; }
    if (inFence || !line.trim() || /^#{1,6} /u.test(line) || /^\|/u.test(line) || /^-\s+\[\[[^\]]+\]\]\s*$/u.test(line)) continue;
    throw new Error(`Home/MOC must contain only navigation and queries, not instructional prose: ${page}:${index + 1}`);
  }
}
const home = await readFile(resolve(vault, "Home.md"), "utf8");
for (const excludedType of ["moc", "dashboard", "system"]) if (!home.includes(`type != "${excludedType}"`)) throw new Error(`Home recently-modified query does not exclude ${excludedType}`);
const navigation = home.match(/^## 导航\s*\n([\s\S]*?)(?=^## )/mu)?.[1] ?? "";
if (/^\|/mu.test(navigation)) throw new Error("Home 导航 must be a bullet list, not a table");
if ((navigation.match(/^-\s+\[\[[^\]]+\]\]\s*$/gmu) ?? []).length !== 7) throw new Error("Home 导航 must contain seven wiki-link bullets");
for (const page of ["01 Programming/Programming MOC.md", "02 Research/Research MOC.md", "03 English/English MOC.md", "04 Projects/Projects MOC.md", "05 Reference/Reference MOC.md", "09 Review/Review Hub.md", "11 Blog/Blog MOC.md"]) {
  if (!/^type: moc$/mu.test(await readFile(resolve(vault, page), "utf8"))) throw new Error(`MOC is missing type: moc: ${page}`);
}
let links = 0;
for (const file of markdown) {
  const text = await readFile(file, "utf8");
  for (const match of text.matchAll(/!?\[\[([^\]|#]+)(?:#[^\]|]+)?(?:\|[^\]]+)?\]\]/gu)) {
    const target = match[1].trim().replace(/\\$/u, "").replace(/\.md$/iu, ""); links += 1;
    if (!byBase.has(target) && !paths.includes(`${target}.md`)) throw new Error(`unresolved wiki link in ${rel(file)}: ${target}`);
  }
}

for (const dataPath of [".obsidian/plugins/quickadd/data.json", ".obsidian-mobile/plugins/quickadd/data.json"]) {
  const data = JSON.parse(await readFile(resolve(vault, dataPath), "utf8"));
  for (const choice of data.choices) if (choice.templatePath && !paths.includes(choice.templatePath)) throw new Error(`missing QuickAdd template: ${choice.templatePath}`);
  if (data.choices.map((choice) => choice.id).join(",") !== "kn-daily,kn-weekly,kn-capture") throw new Error(`${dataPath}: QuickAdd must only own the journal workflow`);
  const daily = data.choices.find((choice) => choice.id === "kn-daily");
  if (daily?.folder?.enabled !== false || daily?.folder?.folders?.length !== 0 || daily?.fileNameFormat?.format !== "08 Journal/Daily/{{DATE:YYYY}}/{{DATE:MM}}/{{DATE:YYYY-MM-DD}}" || daily?.fileExistsBehavior?.mode !== "doNothing") throw new Error(`${dataPath}: daily journal routing mismatch`);
  const weekly = data.choices.find((choice) => choice.id === "kn-weekly");
  if (weekly?.folder?.enabled !== false || weekly?.folder?.folders?.length !== 0 || weekly?.fileNameFormat?.format !== "08 Journal/Weekly/{{DATE:gggg}}/{{DATE:gggg-[W]ww}}" || weekly?.fileExistsBehavior?.mode !== "doNothing") throw new Error(`${dataPath}: weekly journal routing mismatch`);
  const dailyCapture = data.choices.find((choice) => choice.id === "kn-capture");
  if (dailyCapture?.createFileIfItDoesntExist?.template !== "06 Templates/Daily Note Template.md") throw new Error(`${dataPath}: daily capture template mismatch`);
  if (dailyCapture?.captureTo !== "08 Journal/Daily/{{DATE:YYYY}}/{{DATE:MM}}/{{DATE:YYYY-MM-DD}}.md") throw new Error(`${dataPath}: daily capture path mismatch`);
  if (dailyCapture?.insertAfter?.after !== "## 捕获") throw new Error(`${dataPath}: daily capture heading mismatch`);
}

const dailyTemplate = await readFile(resolve(vault, "06 Templates/Daily Note Template.md"), "utf8");
for (const token of ['<% tp.date.now("YYYY年MM月DD日") %>', '<% tp.date.now("YYYY-MM-DD") %>']) if (!dailyTemplate.includes(token)) throw new Error(`Daily Note Templater variable missing: ${token}`);
for (const configDir of [".obsidian", ".obsidian-mobile"]) {
  const core = JSON.parse(await readFile(resolve(vault, configDir, "core-plugins.json"), "utf8"));
  if (core["daily-notes"] !== false || core.templates !== false) throw new Error(`${configDir}: overlapping core Daily Notes/Templates must be disabled`);
  try {
    await readFile(resolve(vault, configDir, "daily-notes.json"), "utf8");
    throw new Error(`${configDir}: disabled Daily Notes must not retain routing configuration`);
  } catch (error) {
    if (!error || typeof error !== "object" || error.code !== "ENOENT") throw error;
  }
  const app = JSON.parse(await readFile(resolve(vault, configDir, "app.json"), "utf8"));
  if (app.vimMode !== true) throw new Error(`${configDir}: Vim mode must be enabled in Base`);
  const templater = JSON.parse(await readFile(resolve(vault, configDir, "plugins/templater-obsidian/data.json"), "utf8"));
  if (templater.trigger_on_file_creation !== false) throw new Error(`${configDir}: Templater must not process every newly created file`);
}

const hotkeys = JSON.parse(await readFile(resolve(vault, ".obsidian/hotkeys.json"), "utf8"));
const assignedHotkeys = new Map();
for (const [command, bindings] of Object.entries(hotkeys)) for (const binding of bindings) {
  const combo = [...binding.modifiers, binding.key].join("+");
  if (assignedHotkeys.has(combo)) throw new Error(`duplicate desktop hotkey ${combo}: ${assignedHotkeys.get(combo)} and ${command}`);
  assignedHotkeys.set(combo, command);
}
for (const command of ["file-explorer:new-file", "file-explorer:new-file-in-new-pane", "templater-obsidian:insert-templater", "templater-obsidian:replace-in-file-templater", "templater-obsidian:jump-to-next-cursor-location", "templater-obsidian:create-new-note-from-template"]) {
  if (!Array.isArray(hotkeys[command]) || hotkeys[command].length !== 0) throw new Error(`${command}: default shortcut must be disabled`);
}
if (hotkeys["knowledge-notebook-tools:lookup-word"]?.[0]?.key !== "K") throw new Error("dictionary shortcut must avoid the core Mod+Shift+W close-window conflict");
if (!hotkeys["quickadd:choice:kn-daily"] || !hotkeys["quickadd:choice:kn-weekly"]) throw new Error("daily and weekly journals must have dedicated shortcuts");

const customRuntime = await readFile(resolve(vault, ".obsidian/plugins/knowledge-notebook-tools/main.js"), "utf8");
if (/require\(["'](?:fs|electron|child_process)["']\)/u.test(customRuntime)) throw new Error("custom plugin contains desktop-only runtime dependency");
if (/_processReview|\.click\(\).*SRS|card_id/iu.test(customRuntime)) throw new Error("custom plugin crosses SRS boundary");
for (const command of ["create-note-from-chinese-title", "translate-focused-input", "translate-selection"]) if (!customRuntime.includes(command)) throw new Error(`custom plugin command missing: ${command}`);
if (!customRuntime.includes("dict.youdao.com")) throw new Error("custom plugin is not using the approved Youdao dictionary path");
if (!customRuntime.includes("normalizeYoudaoData")) throw new Error("custom plugin does not normalize Youdao results");
for (const feature of ["translateMissingExamples", "translationProvider", "kn-language__table"]) if (!customRuntime.includes(feature)) throw new Error(`custom dictionary feature missing: ${feature}`);
for (const configDir of [".obsidian", ".obsidian-mobile"]) {
  const languageSettings = JSON.parse(await readFile(resolve(vault, configDir, "plugins/knowledge-notebook-tools/data.json"), "utf8"));
  if (languageSettings.dictionaryDomain !== "dict.youdao.com" || "offlineDictionaryDomain" in languageSettings) throw new Error(`${configDir}: language settings are not Youdao-only`);
}
try {
  const languageSource = await readFile(resolve(vault, ".knowledge-notebook-src/plugin/src/language.ts"), "utf8");
  const playAudioSource = languageSource.match(/async playAudio\([\s\S]*?\n  releaseTransientAudio\(\)/u)?.[0] ?? "";
  if (!playAudioSource || /createBinary|adapter\.write/u.test(playAudioSource)) throw new Error("transient audio playback may persist data");
  if (/await this\.request/u.test(playAudioSource) || !/previewAudioUrls\.get\(url\)/u.test(playAudioSource) || !/new Audio\(playbackUrl\)/u.test(playAudioSource)) throw new Error("preview audio may lose the user's playback gesture");
  if (!/async preloadAudio\([\s\S]*?this\.request\(url, true\)[\s\S]*?createObjectURL/u.test(languageSource) || !/releasePreviewAudio\([\s\S]*?revokeObjectURL/u.test(languageSource)) throw new Error("preview audio is not transiently preloaded and released");
  if (!/async saveWord\([\s\S]*?createBinary/u.test(languageSource)) throw new Error("saved words do not persist downloaded audio");
  const youdaoSource = await readFile(resolve(vault, ".knowledge-notebook-src/plugin/src/youdao.ts"), "utf8");
  if (!/normalizeYoudaoData/u.test(languageSource) || !/normalizeYoudaoData/u.test(youdaoSource) || !/\\u200B-\\u200D\\u2060\\uFEFF/u.test(youdaoSource)) throw new Error("Youdao display, cache, and Markdown normalization is incomplete");
  if (/Webster|offlineDictionary|离线词典/iu.test(languageSource) || /offlineDictionary/u.test(await readFile(resolve(vault, ".knowledge-notebook-src/plugin/src/settings.ts"), "utf8"))) throw new Error("removed local dictionary feature is still present");
} catch (error) {
  if (!error || typeof error !== "object" || error.code !== "ENOENT") throw error;
}
if (/Webster|offlineDictionary|离线词典/iu.test(customRuntime)) throw new Error("removed local dictionary feature is present in the runtime plugin");
const desktopSyncRuntime = await readFile(resolve(vault, ".obsidian/plugins/knowledge-sync/main.js"), "utf8");
const mobileSyncRuntime = await readFile(resolve(vault, ".obsidian-mobile/plugins/knowledge-sync/main.js"), "utf8");
if (desktopSyncRuntime !== mobileSyncRuntime) throw new Error("desktop and Android Knowledge Sync runtimes differ");
for (const forbiddenRuntime of [/require\(["'](?:fs|electron|child_process)["']\)/u, /FileSystemAdapter/u, /simple-git/iu, /globalThis\.app/u, /\bfetch\(/u]) {
  if (forbiddenRuntime.test(desktopSyncRuntime)) throw new Error(`Knowledge Sync contains a forbidden client dependency: ${forbiddenRuntime}`);
}
for (const feature of ["requestUrl", "notes: update {{numFiles}} {{fileWord}}", "open-source-control", "pair-device", "resolve-conflicts"]) {
  if (!desktopSyncRuntime.includes(feature)) throw new Error(`Knowledge Sync runtime feature missing: ${feature}`);
}
for (const configDir of [".obsidian", ".obsidian-mobile"]) {
  const manifest = JSON.parse(await readFile(resolve(vault, configDir, "plugins/knowledge-sync/manifest.json"), "utf8"));
  if (manifest.id !== "knowledge-sync" || manifest.isDesktopOnly !== false) throw new Error(`${configDir}: Knowledge Sync manifest is not cross-platform`);
}
const desktopHotkeys = JSON.parse(await readFile(resolve(vault, ".obsidian/hotkeys.json"), "utf8"));
if (!desktopHotkeys["knowledge-notebook-tools:create-note-from-chinese-title"] || !desktopHotkeys["quickadd:runQuickAdd"] || !desktopHotkeys["knowledge-sync:open-source-control"]) throw new Error("desktop creation, QuickAdd, or Knowledge Sync hotkey missing");
const mobileApp = JSON.parse(await readFile(resolve(vault, ".obsidian-mobile/app.json"), "utf8"));
if (!mobileApp.mobileToolbarCommands?.includes("knowledge-notebook-tools:create-note-from-chinese-title")) throw new Error("Android Chinese-title entry missing");
if (!mobileApp.mobileToolbarCommands?.includes("knowledge-sync:open-source-control")) throw new Error("Android Knowledge Sync entry missing");
const customStyles = await readFile(resolve(vault, ".obsidian/plugins/knowledge-notebook-tools/styles.css"), "utf8");
for (const layoutRule of ["height:44px!important", "max-height:90vh", "overflow-x:hidden", "box-sizing:border-box", "line-height:normal!important"]) {
  if (!customStyles.includes(layoutRule)) throw new Error(`custom plugin layout rule missing: ${layoutRule}`);
}

const textExtensions = new Set([".md", ".json", ".ts", ".mjs", ".html", ".css", ".txt"]);
const secretPatterns = [
  /-----BEGIN (?:OPENSSH|RSA|EC|DSA) PRIVATE KEY-----/u,
  /\b(?:api[_-]?key|token|password|secret)\s*[:=]\s*["'][A-Za-z0-9_\-]{16,}["']/iu,
  /KSYNC-(?:INVITE|SERVER|CLIENT)-1:[A-Za-z0-9_-]{30,}/u,
];
for (const file of files) {
  const info = await stat(file);
  if (info.size > 10 * 1024 * 1024) throw new Error(`large file over 10 MiB: ${rel(file)}`);
  if (!textExtensions.has(extname(file).toLowerCase()) || rel(file).endsWith("verify-vault.mjs")) continue;
  const text = await readFile(file, "utf8");
  if (secretPatterns.some((pattern) => pattern.test(text))) throw new Error(`possible secret: ${rel(file)}`);
}

if (paths.includes("knowledgenotebook完整手册.html")) {
  const html = await readFile(resolve(vault, "knowledgenotebook完整手册.html"), "utf8");
  if (/<(?:script|link|img)[^>]+(?:src|href)=["']https?:/iu.test(html)) throw new Error("manual has external runtime resource");
  for (const anchor of html.matchAll(/href=["']#([^"']+)["']/gu)) if (!html.includes(`id="${anchor[1]}"`)) throw new Error(`manual anchor missing: ${anchor[1]}`);
} else if (sourceCheckout) {
  throw new Error("source checkout is missing the standalone HTML manual");
}

console.log(JSON.stringify({ files: files.length, json: jsonCount, markdown: markdown.length, wikiLinks: links, algorithm: "FSRS-6", dataStore: "NOTES", forbiddenArtifacts: 0 }, null, 2));
