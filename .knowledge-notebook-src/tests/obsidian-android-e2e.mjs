import { pathToFileURL } from "node:url";

for (const key of ["HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY", "http_proxy", "https_proxy", "all_proxy"]) delete process.env[key];
process.env.NO_PROXY = "127.0.0.1,localhost";
const modulePath = process.env.PLAYWRIGHT_MODULE ?? "D:/knowledge-notebook/.knowledge-notebook-src/node_modules/playwright/index.mjs";
const { chromium } = await import(pathToFileURL(modulePath).href);
const browser = await chromium.connectOverCDP(process.env.OBSIDIAN_CDP ?? "http://127.0.0.1:9232");
const page = browser.contexts()[0].pages().find((candidate) => candidate.url() === "http://localhost/");
if (!page) throw new Error("Android Obsidian WebView was not found");

await page.waitForFunction(() => globalThis.app?.plugins?.getPlugin("knowledge-notebook-tools") && globalThis.app?.plugins?.getPlugin("knowledge-sync"), null, { timeout: 30_000 });
const pairingAtStartup = page.locator(".knowledge-sync-pairing-modal");
if (await pairingAtStartup.count()) await pairingAtStartup.getByRole("button", { name: "取消", exact: true }).click();
for (let attempt = 0; attempt < 3 && await page.locator(".modal-container").count(); attempt += 1) await page.keyboard.press("Escape");

const baseline = await page.evaluate(async () => {
  const sync = globalThis.app.plugins.getPlugin("knowledge-sync");
  const appConfig = JSON.parse(await globalThis.app.vault.adapter.read(".obsidian-mobile/app.json"));
  return {
    configDir: globalThis.app.vault.configDir,
    mobile: document.body.classList.contains("is-mobile"),
    plugins: [...globalThis.app.plugins.enabledPlugins].sort(),
    syncConfigured: sync.engine.configured(),
    syncIdentity: sync.settings.clientBundle,
    toolbar: appConfig.mobileToolbarCommands,
  };
});
assert(baseline.configDir === ".obsidian-mobile" && baseline.mobile, `Android did not use the mobile configuration: ${JSON.stringify(baseline)}`);
for (const id of ["dataview", "obsidian-spaced-repetition", "quickadd", "templater-obsidian", "knowledge-notebook-tools", "knowledge-sync", "read-only-view"]) {
  assert(baseline.plugins.includes(id), `Required Android plugin is not enabled: ${id}`);
}
for (const command of ["obsidian-spaced-repetition:srs-review-flashcards", "knowledge-notebook-tools:lookup-word", "knowledge-sync:open-source-control"]) {
  assert(baseline.toolbar.includes(command), `Android toolbar is missing ${command}`);
}
assert(!baseline.syncConfigured && !baseline.syncIdentity, "Android Base contains a server address or device identity");
await cleanupPreviousArtifacts();

await openFile("Home.md");
await page.locator(".markdown-preview-view:visible").last().waitFor({ state: "visible", timeout: 15_000 });
await page.waitForTimeout(1_000);
await assertFits(page.locator(".workspace-leaf.mod-active"), "Android Home");
await page.screenshot({ path: "D:/knowledge-sync/target/formal-android-home.png", fullPage: false });

await page.evaluate(() => globalThis.app.commands.executeCommandById("knowledge-notebook-tools:create-note-from-chinese-title"));
const creator = page.locator(".kn-note-creator-modal");
await creator.waitFor({ state: "visible" });
await assertFits(creator, "Android note creator");
const noteTypes = await creator.locator("#kn-note-type option").allTextContents();
assert(noteTypes.length === 15 && noteTypes.every((label) => label.trim()), `Android note types are incomplete: ${JSON.stringify(noteTypes)}`);
const noteTypeHeight = await creator.locator("#kn-note-type").evaluate((element) => element.getBoundingClientRect().height);
assert(noteTypeHeight >= 42, `Android note-type control clips text: ${noteTypeHeight}`);
await creator.screenshot({ path: "D:/knowledge-sync/target/formal-android-note-creator.png" });
await creator.getByRole("button", { name: "取消", exact: true }).click();

for (const noteCase of [
  { id: "language", folder: "01 Programming/Languages", title: "测试 Rust 编程语言", fileName: "test-rust-programming-language", heading: "## 核心语法与语义" },
  { id: "tool", folder: "01 Programming/Tools", title: "测试 Cargo 开发工具", fileName: "test-cargo-development-tool", heading: "## 核心工作流" },
  { id: "snippet", folder: "01 Programming/Snippets", title: "测试 Rust 错误处理片段", fileName: "test-rust-error-handling-snippet", heading: "## 代码" },
]) {
  await page.evaluate(() => globalThis.app.commands.executeCommandById("knowledge-notebook-tools:create-note-from-chinese-title"));
  await creator.waitFor({ state: "visible" });
  await creator.locator("#kn-note-type").selectOption(noteCase.id);
  await creator.locator("#kn-note-chinese").fill(noteCase.title);
  await creator.locator("#kn-note-english").fill(noteCase.fileName);
  await creator.getByRole("button", { name: "创建", exact: true }).click();
  await creator.waitFor({ state: "detached", timeout: 15_000 });
  const result = await page.evaluate(async () => {
    const file = globalThis.app.workspace.getActiveFile();
    return file ? { path: file.path, text: await globalThis.app.vault.read(file) } : null;
  });
  assert(result?.path === `${noteCase.folder}/${noteCase.fileName}.md`, `${noteCase.id} was routed incorrectly: ${result?.path}`);
  assert(result.text.includes(`  - ${JSON.stringify(noteCase.title)}`), `${noteCase.id} lost its Chinese alias`);
  assert(result.text.includes(noteCase.heading), `${noteCase.id} did not expand the expected template`);
  await page.evaluate(async (path) => {
    const file = globalThis.app.vault.getFileByPath(path);
    if (file) await globalThis.app.vault.delete(file, true);
  }, result.path);
}

await openFile("06 Templates/Inbox Template.md");
await page.evaluate(() => {
  const view = globalThis.app.workspace.activeLeaf?.view;
  if (view?.getMode?.() !== "source") globalThis.app.commands.executeCommandById("markdown:toggle-preview");
});
await page.locator(".markdown-source-view:visible").last().waitFor({ state: "visible", timeout: 10_000 });
await page.evaluate(() => globalThis.app.commands.executeCommandById("knowledge-notebook-tools:lookup-word"));
const dictionary = page.locator(".kn-language-modal");
await dictionary.waitFor({ state: "visible", timeout: 10_000 });
await dictionary.locator("input[type='search']").fill("hello");
await dictionary.getByRole("button", { name: "查词", exact: true }).click();
await dictionary.locator(".kn-language__heading h2", { hasText: "hello" }).waitFor({ state: "visible", timeout: 30_000 });
await assertFits(dictionary, "Android dictionary");
const tables = await dictionary.locator("table.kn-language__table").count();
assert(tables >= 2, "Android dictionary did not render bilingual structured results");
const tableLayout = await dictionary.locator("table.kn-language__table").first().evaluate((table) => ({
  head: getComputedStyle(table.querySelector("thead")).display,
  headPosition: getComputedStyle(table.querySelector("thead")).position,
  headWidth: table.querySelector("thead").getBoundingClientRect().width,
  row: getComputedStyle(table.querySelector("tbody tr")).display,
  width: table.getBoundingClientRect().width,
}));
assert(tableLayout.headPosition === "absolute" && tableLayout.headWidth <= 1 && tableLayout.row === "block", `Android dictionary tables did not become narrow-screen cards: ${JSON.stringify(tableLayout)}`);
await page.waitForFunction(() => {
  const button = [...document.querySelectorAll(".kn-language-modal button")].find((item) => item.textContent?.trim() === "英音");
  return button && !button.disabled;
}, null, { timeout: 30_000 });
const audioBefore = await audioFiles();
await dictionary.getByRole("button", { name: "英音", exact: true }).click();
await page.waitForTimeout(100);
const transient = await page.evaluate(() => {
  const service = globalThis.app.plugins.getPlugin("knowledge-notebook-tools").language;
  return { player: Boolean(service.transientPlayer), source: service.transientPlayer?.src ?? "", previews: service.previewAudioUrls.size };
});
assert(transient.player && transient.source.startsWith("blob:") && transient.previews > 0, `Android preview audio did not start from transient memory: ${JSON.stringify(transient)}`);
await page.screenshot({ path: "D:/knowledge-sync/target/formal-android-dictionary.png", fullPage: false });
await page.keyboard.press("Escape");
await dictionary.waitFor({ state: "detached", timeout: 10_000 });
assert(JSON.stringify(await audioFiles()) === JSON.stringify(audioBefore), "Android preview audio persisted without Save");

await page.evaluate(() => globalThis.app.commands.executeCommandById("knowledge-notebook-tools:lookup-word"));
await dictionary.waitFor({ state: "visible" });
await dictionary.locator("input[type='search']").fill("hello");
await dictionary.getByRole("button", { name: "查词", exact: true }).click();
await dictionary.getByText("有道词典 · 缓存", { exact: true }).waitFor({ state: "visible", timeout: 15_000 });
await dictionary.getByRole("button", { name: "保存", exact: true }).click();
await dictionary.getByRole("button", { name: "已保存", exact: true }).waitFor({ state: "visible", timeout: 45_000 });
await page.keyboard.press("Escape");
await dictionary.waitFor({ state: "detached", timeout: 10_000 });
const saved = await readVaultFile("03 English/Vocabulary/hello.md");
assert(saved.includes("```kn-quiz") && saved.includes("hello 的中文含义是什么？"), "Android saved word is missing automatic review questions");
assert((await audioFiles()).length > audioBefore.length, "Android Save did not persist downloaded word audio");

await openFile("03 English/Vocabulary/hello.md");
await page.evaluate(() => globalThis.app.commands.executeCommandById("obsidian-spaced-repetition:srs-review-flashcards"));
const card = page.getByText("hello 的中文含义是什么？", { exact: true }).last();
await card.waitFor({ state: "visible", timeout: 20_000 });
await page.getByRole("button", { name: /显示答案|Show Answer/iu }).last().click();
const good = page.locator("button.sr-good-button:visible").last();
await good.waitFor({ state: "visible", timeout: 10_000 });
await good.click();
await page.waitForTimeout(1_200);
await page.keyboard.press("Escape");
const reviewed = await readVaultFile("03 English/Vocabulary/hello.md");
assert(/hello 的中文含义是什么？[\s\S]*?<!--SR:/u.test(reviewed), "Android review did not persist an FSRS Markdown comment");

await openFile("03 English/English MOC.md");
await page.locator(".markdown-preview-view:visible").last().waitFor({ state: "visible" });
assert(!await page.locator(".markdown-source-view:visible").count(), "Android MOC opened in edit mode");

await page.evaluate(() => globalThis.app.commands.executeCommandById("knowledge-sync:open-source-control"));
const pairing = page.locator(".knowledge-sync-pairing-modal");
await pairing.waitFor({ state: "visible" });
assert(await pairing.locator("textarea[aria-label='一次性设备配对信息']").count() === 1, "Android Knowledge Sync requires more than the one-time invitation");
await assertFits(pairing, "Android Knowledge Sync pairing");
await pairing.screenshot({ path: "D:/knowledge-sync/target/formal-android-pairing.png" });
await pairing.getByRole("button", { name: "取消", exact: true }).click();
await pairing.waitFor({ state: "detached", timeout: 10_000 });

const viewport = await page.evaluate(() => ({ width: innerWidth, documentWidth: document.documentElement.scrollWidth }));
assert(viewport.documentWidth <= viewport.width + 2, `Android document has horizontal overflow: ${JSON.stringify(viewport)}`);
await page.screenshot({ path: "D:/knowledge-sync/target/formal-android-final.png", fullPage: false });
process.stdout.write(`${JSON.stringify({ result: "Android formal Vault workflows passed", noteTypes: noteTypes.length, dictionaryTables: tables, previewAudioFiles: 0, savedAudioFiles: (await audioFiles()).length - audioBefore.length }, null, 2)}\n`);
process.exit(0);

async function openFile(path) {
  await page.evaluate(async (path) => {
    const file = globalThis.app.vault.getFileByPath(path);
    if (!file) throw new Error(`Missing file: ${path}`);
    await globalThis.app.workspace.getLeaf(false).openFile(file);
  }, path);
  await page.waitForTimeout(400);
}

async function cleanupPreviousArtifacts() {
  await page.evaluate(async () => {
    for (const file of [...globalThis.app.vault.getFiles()]) {
      if (file.path === "03 English/Vocabulary/hello.md" || file.path.startsWith("07 Attachments/Audio/hello.")) await globalThis.app.vault.delete(file, true);
    }
    await globalThis.app.plugins.getPlugin("knowledge-notebook-tools").language.clearCache();
  });
}

async function readVaultFile(path) {
  return page.evaluate(async (path) => {
    const file = globalThis.app.vault.getFileByPath(path);
    if (!file) throw new Error(`Missing file: ${path}`);
    return globalThis.app.vault.read(file);
  }, path);
}

async function audioFiles() {
  return page.evaluate(async () => {
    try { return (await globalThis.app.vault.adapter.list("07 Attachments/Audio")).files.sort(); }
    catch { return []; }
  });
}

async function assertFits(locator, name) {
  const result = await locator.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    return { rect: rect.toJSON(), clientWidth: element.clientWidth, scrollWidth: element.scrollWidth };
  });
  const viewport = await page.evaluate(() => ({ width: innerWidth, height: innerHeight }));
  assert(result.rect.x >= -1 && result.rect.right <= viewport.width + 1, `${name} exceeds viewport: ${JSON.stringify({ result, viewport })}`);
  assert(result.scrollWidth <= result.clientWidth + 2, `${name} has horizontal overflow: ${JSON.stringify(result)}`);
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}
