import { pathToFileURL } from "node:url";

for (const key of ["HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY", "http_proxy", "https_proxy", "all_proxy"]) delete process.env[key];
process.env.NO_PROXY = "127.0.0.1,localhost";

const modulePath = process.env.PLAYWRIGHT_MODULE ?? "D:/knowledge-notebook/.knowledge-notebook-src/node_modules/playwright/index.mjs";
const endpoint = process.env.OBSIDIAN_CDP ?? "http://127.0.0.1:9233";
const output = process.env.OBSIDIAN_TEST_OUTPUT ?? "D:/knowledge-sync/target";
const { chromium } = await import(pathToFileURL(modulePath).href);
const browser = await chromium.connectOverCDP(endpoint);
const page = browser.contexts()[0].pages().find((candidate) => candidate.url().startsWith("app://obsidian.md"));
if (!page) throw new Error("Windows Obsidian page was not found");

await page.waitForSelector(".workspace", { timeout: 20_000 });
const trust = page.getByRole("button", { name: "信任仓库作者并启用插件" });
if (await trust.count()) await trust.click();
await page.waitForFunction(() => globalThis.app?.plugins?.enabledPlugins?.has("knowledge-notebook-tools"), null, { timeout: 30_000 });
await page.waitForFunction(() => globalThis.app?.plugins?.enabledPlugins?.has("knowledge-sync"), null, { timeout: 30_000 });
await page.waitForFunction(() => globalThis.app?.plugins?.getPlugin("knowledge-notebook-tools") && globalThis.app?.plugins?.getPlugin("knowledge-sync"), null, { timeout: 30_000 });
await closePairingIfOpen();
await closeSettingsIfOpen();
for (let attempt = 0; attempt < 3 && await page.locator(".modal-container").count(); attempt += 1) await page.keyboard.press("Escape");

const baseline = await page.evaluate(async () => {
  const sync = globalThis.app.plugins.getPlugin("knowledge-sync");
  return {
    configDir: globalThis.app.vault.configDir,
    plugins: [...globalThis.app.plugins.enabledPlugins].sort(),
    syncConfigured: sync.engine.configured(),
    syncIdentity: sync.settings.clientBundle,
  };
});
assert(baseline.configDir === ".obsidian", `Unexpected desktop config directory: ${baseline.configDir}`);
for (const id of ["dataview", "obsidian-spaced-repetition", "quickadd", "templater-obsidian", "knowledge-notebook-tools", "knowledge-sync"]) {
  assert(baseline.plugins.includes(id), `Required plugin is not enabled: ${id}`);
}
assert(!baseline.syncConfigured && !baseline.syncIdentity, "Base Vault contains a server address or device identity");
await cleanupPreviousArtifacts();

const dailyDate = await page.evaluate(() => window.moment().format("YYYY-MM-DD"));
const dailyChineseDate = await page.evaluate(() => window.moment().format("YYYY年MM月DD日"));
const dailyMonth = await page.evaluate(() => window.moment().format("MM"));
const dailyPath = `08 Journal/Daily/${dailyDate.slice(0, 4)}/${dailyMonth}/${dailyDate}.md`;
const journalRuntime = await page.evaluate(() => ({
  dailyNotesEnabled: Boolean(globalThis.app.internalPlugins.getEnabledPluginById("daily-notes")),
  vimMode: globalThis.app.vault.getConfig("vimMode"),
}));
assert(!journalRuntime.dailyNotesEnabled, "Core Daily Notes is still enabled");
assert(journalRuntime.vimMode === true, "Vim mode is not enabled in Base");
await page.evaluate(async (path) => {
  const existing = globalThis.app.vault.getFileByPath(path);
  if (existing) await globalThis.app.vault.delete(existing, true);
  globalThis.app.commands.executeCommandById("quickadd:choice:kn-daily");
}, dailyPath);
await page.waitForFunction((path) => globalThis.app.workspace.getActiveFile()?.path === path, dailyPath, { timeout: 15_000 });
assert(await page.locator(".prompt:visible").count() === 0, "Opening today's journal displayed an unexpected folder prompt");
const dailyText = await readVaultFile(dailyPath);
assert(!/<%|\{\{date:/u.test(dailyText), `QuickAdd/Templater left an unresolved template variable: ${dailyText.slice(0, 300)}`);
assert(dailyText.includes(`  - ${dailyChineseDate}`), "Templater did not expand the Chinese date alias");
assert(dailyText.includes(`created: ${dailyDate}`), "Templater did not expand the created date");
assert(dailyText.includes(`# ${dailyDate}`), "Templater did not expand the heading date");
await page.evaluate(() => globalThis.app.commands.executeCommandById("quickadd:choice:kn-daily"));
await page.waitForFunction((path) => globalThis.app.workspace.getActiveFile()?.path === path, dailyPath, { timeout: 15_000 });
assert(await page.locator(".prompt:visible").count() === 0, "Reopening today's journal displayed an unexpected folder prompt");
const dailyMatches = await page.evaluate((path) => globalThis.app.vault.getFiles().filter((file) => file.path === path).length, dailyPath);
assert(dailyMatches === 1, "Opening today's journal created a duplicate file");
await page.evaluate(async (path) => {
  const file = globalThis.app.vault.getFileByPath(path);
  if (file) await globalThis.app.vault.delete(file, true);
}, dailyPath);

const weeklyName = await page.evaluate(() => window.moment().format("gggg-[W]ww"));
const weeklyYear = await page.evaluate(() => window.moment().format("gggg"));
const weeklyPath = `08 Journal/Weekly/${weeklyYear}/${weeklyName}.md`;
await page.evaluate(async (path) => {
  const existing = globalThis.app.vault.getFileByPath(path);
  if (existing) await globalThis.app.vault.delete(existing, true);
  globalThis.app.commands.executeCommandById("quickadd:choice:kn-weekly");
}, weeklyPath);
await page.waitForFunction((path) => globalThis.app.workspace.getActiveFile()?.path === path, weeklyPath, { timeout: 15_000 });
assert(await page.locator(".prompt:visible").count() === 0, "Opening this week's review displayed an unexpected folder prompt");
const weeklyText = await readVaultFile(weeklyPath);
assert(!/<%|\{\{DATE:/u.test(weeklyText), `Weekly journal left an unresolved template variable: ${weeklyText.slice(0, 300)}`);
assert(weeklyText.includes(`# ${weeklyName}`), "Weekly journal did not use the ISO week filename as its heading");
await page.evaluate(async (path) => {
  const file = globalThis.app.vault.getFileByPath(path);
  if (file) await globalThis.app.vault.delete(file, true);
}, weeklyPath);

await openFile("Home.md", "preview");
await page.locator(".markdown-preview-view").last().waitFor({ state: "visible" });
await page.waitForTimeout(1_500);
const home = page.locator(".markdown-preview-view:visible").last();
await expectText(home, "最近修改");
const navigation = await home.evaluate((root) => {
  const heading = [...root.querySelectorAll("h2")].find((item) => item.textContent?.trim() === "导航");
  const list = heading?.parentElement?.nextElementSibling?.querySelector("ul") ?? heading?.parentElement?.nextElementSibling;
  return { tag: list?.tagName ?? "", items: list ? [...list.querySelectorAll(":scope > li")].length : 0 };
});
assert(navigation.tag === "UL" && navigation.items === 7, `Home navigation is not a seven-item bullet list: ${JSON.stringify(navigation)}`);
await page.screenshot({ path: `${output}/formal-windows-home.png`, fullPage: false });

await page.evaluate(() => globalThis.app.commands.executeCommandById("knowledge-notebook-tools:create-note-from-chinese-title"));
const creator = page.locator(".kn-note-creator-modal");
await creator.waitFor({ state: "visible" });
const typeSelect = creator.locator("#kn-note-type");
const typeLayout = await typeSelect.evaluate((element) => {
  const style = getComputedStyle(element);
  return {
    options: [...element.options].map((option) => option.text),
    height: element.getBoundingClientRect().height,
    lineHeight: Number.parseFloat(style.lineHeight),
    overflow: style.overflow,
  };
});
assert(typeLayout.options.length === 15, `Incomplete note-type list: ${JSON.stringify(typeLayout.options)}`);
assert(typeLayout.options.every((label) => label.trim().length > 0), "A note type has an empty label");
assert(typeLayout.height >= 42 && (!Number.isFinite(typeLayout.lineHeight) || typeLayout.height > typeLayout.lineHeight), `Note type text may be clipped: ${JSON.stringify(typeLayout)}`);

for (const noteCase of [
  { id: "language", folder: "01 Programming/Languages", title: "测试 Rust 编程语言", fileName: "test-rust-programming-language", heading: "## 核心语法与语义" },
  { id: "tool", folder: "01 Programming/Tools", title: "测试 Cargo 开发工具", fileName: "test-cargo-development-tool", heading: "## 核心工作流" },
  { id: "snippet", folder: "01 Programming/Snippets", title: "测试 Rust 错误处理片段", fileName: "test-rust-error-handling-snippet", heading: "## 代码" },
]) {
  await typeSelect.selectOption(noteCase.id);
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
  await page.evaluate(() => globalThis.app.commands.executeCommandById("knowledge-notebook-tools:create-note-from-chinese-title"));
  await creator.waitFor({ state: "visible" });
}

await typeSelect.selectOption("concept");
const chineseTitle = "测试操作系统进程调度";
await creator.locator("#kn-note-chinese").fill(chineseTitle);
await creator.getByRole("button", { name: "创建", exact: true }).click();
await creator.waitFor({ state: "detached", timeout: 35_000 });
const created = await page.evaluate(async () => {
  const file = globalThis.app.workspace.getActiveFile();
  return file ? { path: file.path, text: await globalThis.app.vault.read(file) } : null;
});
assert(created?.path.startsWith("01 Programming/Concepts/") && /\/[a-z0-9]+(?:-[a-z0-9]+)*\.md$/u.test(created.path), `One-click Chinese title creation produced an invalid path: ${created?.path}`);
assert(created.text.includes(`  - ${JSON.stringify(chineseTitle)}`), "The full Chinese alias was not preserved");
const conceptPath = created.path;

await page.evaluate(() => globalThis.app.commands.executeCommandById("knowledge-notebook-tools:create-note-from-chinese-title"));
await creator.waitFor({ state: "visible" });
await creator.locator("#kn-note-english").fill("知识图谱");
await creator.locator("#kn-note-english").focus();
await page.keyboard.press("Control+Shift+U");
const translation = page.locator(".kn-translation-modal");
await translation.waitFor({ state: "visible" });
await translation.getByRole("button", { name: "开始翻译", exact: true }).click();
const translationOutput = translation.locator("textarea[aria-label='翻译结果']");
await page.waitForFunction(() => {
  const output = document.querySelector(".kn-translation-modal textarea[aria-label='翻译结果']");
  return output && output.value && output.value !== "正在翻译……";
}, null, { timeout: 30_000 });
const translatedText = await translationOutput.inputValue();
assert(!/失败|HTTP/iu.test(translatedText) && /[A-Za-z]/u.test(translatedText), `Focused-input translation failed: ${translatedText}`);
await translation.getByRole("button", { name: "使用结果", exact: true }).click();
const translatedInput = await creator.locator("#kn-note-english").inputValue();
assert(!/\p{Script=Han}/u.test(translatedInput) && /[A-Za-z]/u.test(translatedInput), `Translation was not returned to the focused input: ${translatedInput}`);
await creator.getByRole("button", { name: "取消", exact: true }).click();

await page.evaluate(async (path) => {
  const file = globalThis.app.vault.getFileByPath(path);
  await globalThis.app.vault.process(file, (text) => `${text.trimEnd()}\n\n## Runtime verification\n\n中文Python内容。\n\n\`中文Python\`\n\n\`kn-quiz\` follows.\n\n\`\`\`kn-quiz\ntype: true-false\nquestion: 2 + 2 等于 4。\nanswer: true\nhint:\nexplanation:\n\`\`\`\n\n测试调度问题？\n?\n测试调度答案。\n`);
}, conceptPath);
await waitForVaultText(conceptPath, "中文 Python 内容。", 12_000);
const formatted = await readVaultFile(conceptPath);
assert(formatted.includes("中文 Python 内容。"), `Idle formatter did not normalize CJK/Latin spacing: ${JSON.stringify(formatted.slice(-700))}`);
assert(formatted.includes("`中文Python`"), "Idle formatter changed protected inline code");

await openFile(conceptPath, "preview");
await page.locator(".markdown-preview-view:visible").last().evaluate((element) => { element.scrollTop = element.scrollHeight; });
await page.waitForTimeout(500);
const quiz = page.locator(".kn-quiz:visible", { hasText: "2 + 2 等于 4。" }).last();
await quiz.waitFor({ state: "visible", timeout: 15_000 });
await quiz.getByLabel("正确").check();
await quiz.getByRole("button", { name: "检查答案", exact: true }).click();
await page.waitForFunction(() => [...document.querySelectorAll(".kn-quiz")].some((element) => element.textContent?.includes("2 + 2 等于 4。") && element.querySelector(".kn-quiz__result")?.textContent?.trim()), null, { timeout: 10_000 });
await expectText(quiz, "正确。");

await page.evaluate(() => globalThis.app.commands.executeCommandById("obsidian-spaced-repetition:srs-review-flashcards"));
const reviewQuestion = page.getByText("测试调度问题？", { exact: true }).last();
await reviewQuestion.waitFor({ state: "visible", timeout: 20_000 });
const showAnswer = page.getByRole("button", { name: /显示答案|Show Answer/iu }).last();
await showAnswer.click();
const good = page.getByRole("button", { name: /^(?:Good|较好|好)\b/iu }).last();
await good.waitFor({ state: "visible", timeout: 10_000 });
await good.click();
await page.waitForTimeout(1_200);
await page.keyboard.press("Escape");
const reviewed = await readVaultFile(conceptPath);
assert(/测试调度答案。[\s\S]*?<!--SR:/u.test(reviewed), "Spaced Repetition did not store the schedule beside the Markdown card");
const scheduleComment = [...reviewed.matchAll(/<!--SR:[\s\S]*?-->/gu)].at(-1)?.[0];
assert(scheduleComment, "Spaced Repetition did not create a recoverable Markdown schedule comment");
await page.evaluate(async (path) => {
  const file = globalThis.app.vault.getFileByPath(path);
  await globalThis.app.vault.process(file, (text) => `${text.trimEnd()}\n\n再次Python验证。\n`);
}, conceptPath);
await waitForVaultText(conceptPath, "再次 Python 验证。", 12_000);
const afterScheduleFormat = await readVaultFile(conceptPath);
assert(afterScheduleFormat.includes(scheduleComment), "Idle formatter changed a real Spaced Repetition schedule comment");

await openFile(conceptPath, "source");
const sourceView = page.locator(".markdown-source-view:visible").last();
await sourceView.waitFor({ state: "visible" });
const editorLayout = await sourceView.evaluate((root) => {
  const content = root.querySelector(".cm-sizer");
  const scroller = root.querySelector(".cm-scroller");
  const width = root.getBoundingClientRect().width;
  return { width, scrollerWidth: scroller?.getBoundingClientRect().width ?? 0, contentWidth: content?.getBoundingClientRect().width ?? 0 };
});
assert(editorLayout.contentWidth / editorLayout.scrollerWidth >= 0.80, `Editor still has excessive side whitespace: ${JSON.stringify(editorLayout)}`);
const pillAlignment = await page.evaluate(() => {
  const pill = [...document.querySelectorAll(".metadata-property[data-property-key='aliases'] .multi-select-pill")].find((element) => element.checkVisibility());
  const text = pill?.querySelector(".multi-select-pill-content");
  if (!pill || !text) return null;
  const outer = pill.getBoundingClientRect();
  const inner = text.getBoundingClientRect();
  return { delta: Math.abs((outer.top + outer.bottom) / 2 - (inner.top + inner.bottom) / 2), outer: outer.toJSON(), inner: inner.toJSON() };
});
assert(pillAlignment && pillAlignment.delta <= 2, `Alias pill text is vertically offset: ${JSON.stringify(pillAlignment)}`);
const statusLayout = await page.evaluate(() => {
  const status = document.querySelector("body:not(.is-mobile) .status-bar");
  const rect = status?.getBoundingClientRect();
  return rect ? { rect: rect.toJSON(), viewport: { width: innerWidth, height: innerHeight } } : null;
});
assert(statusLayout && statusLayout.rect.width >= statusLayout.viewport.width - 2 && Math.abs(statusLayout.rect.bottom - statusLayout.viewport.height) <= 1 && statusLayout.rect.height >= 24 && statusLayout.rect.height <= 28, `Desktop status bar does not match the full-width bottom layout: ${JSON.stringify(statusLayout)}`);

const audioBefore = await attachmentAudioFiles();
await page.evaluate(() => globalThis.app.commands.executeCommandById("knowledge-notebook-tools:lookup-word"));
const dictionary = page.locator(".kn-language-modal");
await dictionary.waitFor({ state: "visible" });
await dictionary.locator("input[type='search']").fill("hello");
await dictionary.getByRole("button", { name: "查词", exact: true }).click();
await dictionary.locator(".kn-language__heading h2", { hasText: "hello" }).waitFor({ state: "visible", timeout: 30_000 });
assert(await dictionary.locator("table.kn-language__table").count() >= 2, "Dictionary did not render normalized bilingual tables");
const ukAudio = dictionary.getByRole("button", { name: "英音", exact: true });
await ukAudio.waitFor({ state: "visible", timeout: 30_000 });
await page.waitForFunction(() => {
  const button = [...document.querySelectorAll(".kn-language-modal button")].find((item) => item.textContent?.trim() === "英音");
  return button && !button.disabled;
}, null, { timeout: 30_000 });
await ukAudio.click();
await page.waitForTimeout(80);
const transientAudio = await page.evaluate(() => {
  const service = globalThis.app.plugins.getPlugin("knowledge-notebook-tools").language;
  return { present: Boolean(service.transientPlayer), source: service.transientPlayer?.src ?? "", previews: service.previewAudioUrls.size };
});
assert(transientAudio.present && transientAudio.source.startsWith("blob:") && transientAudio.previews > 0, `Dictionary audio is not playing from transient memory: ${JSON.stringify(transientAudio)}`);
await dictionary.locator(".modal-close-button").click();
await dictionary.waitFor({ state: "detached" });
const audioAfterPreview = await attachmentAudioFiles();
assert(JSON.stringify(audioAfterPreview) === JSON.stringify(audioBefore), `Preview audio persisted files without Save: ${JSON.stringify({ audioBefore, audioAfterPreview })}`);
const released = await page.evaluate(() => {
  const service = globalThis.app.plugins.getPlugin("knowledge-notebook-tools").language;
  return { player: service.transientPlayer, previews: service.previewAudioUrls.size };
});
assert(!released.player && released.previews === 0, `Transient audio was not released after closing the lookup: ${JSON.stringify(released)}`);

await page.evaluate(() => globalThis.app.commands.executeCommandById("knowledge-notebook-tools:lookup-word"));
await dictionary.waitFor({ state: "visible" });
await dictionary.locator("input[type='search']").fill("hello");
await dictionary.getByRole("button", { name: "查词", exact: true }).click();
await dictionary.getByText("有道词典 · 缓存", { exact: true }).waitFor({ state: "visible", timeout: 15_000 });
await page.waitForFunction(() => {
  const button = [...document.querySelectorAll(".kn-language-modal button")].find((item) => item.textContent?.trim() === "英音");
  return button && !button.disabled;
}, null, { timeout: 30_000 });
await dictionary.getByRole("button", { name: "保存", exact: true }).click();
await dictionary.getByRole("button", { name: "已保存", exact: true }).waitFor({ state: "visible", timeout: 45_000 });
const wordNote = await readVaultFile("03 English/Vocabulary/hello.md");
assert(wordNote.includes("type: word") && wordNote.includes("```kn-quiz") && wordNote.includes("## Recall cards"), "Saved word note is missing review data");
const audioAfterSave = await attachmentAudioFiles();
assert(audioAfterSave.length > audioBefore.length, "Saving a word did not persist any successfully downloaded audio");
await dictionary.locator(".modal-close-button").click();

await openFile("01 Programming/Programming MOC.md", "preview");
await page.locator(".markdown-preview-view:visible").last().waitFor({ state: "visible" });
assert(!await page.locator(".markdown-source-view:visible").count(), "A navigation MOC opened as an editable note");

await page.evaluate(() => globalThis.app.commands.executeCommandById("knowledge-sync:pair-device"));
const pairing = page.locator(".knowledge-sync-pairing-modal");
await pairing.waitFor({ state: "visible" });
assert(await pairing.locator("textarea[aria-label='一次性设备配对信息']").count() === 1, "Knowledge Sync pairing is not a single invitation workflow");
await assertFits(pairing, "Knowledge Sync pairing modal");
await pairing.screenshot({ path: `${output}/formal-windows-pairing.png` });
await pairing.getByRole("button", { name: "取消", exact: true }).click();

await page.screenshot({ path: `${output}/formal-windows-final.png`, fullPage: false });
process.stdout.write(JSON.stringify({
  result: "Windows formal Vault workflows passed",
  conceptPath,
  noteTypes: typeLayout.options.length,
  previewAudioFiles: audioAfterPreview.length - audioBefore.length,
  savedAudioFiles: audioAfterSave.length - audioBefore.length,
}, null, 2));
process.stdout.write("\n");
process.exit(0);

async function closePairingIfOpen() {
  await page.waitForTimeout(400);
  const pairing = page.locator(".knowledge-sync-pairing-modal:visible");
  if (await pairing.count()) {
    await pairing.getByRole("button", { name: "取消", exact: true }).click();
    await pairing.waitFor({ state: "detached" });
  }
}

async function closeSettingsIfOpen() {
  const settings = page.locator(".modal.mod-settings");
  if (await settings.count()) {
    await settings.locator(".modal-close-button").click();
    await settings.waitFor({ state: "detached" });
  }
}

async function cleanupPreviousArtifacts() {
  await page.evaluate(async () => {
    for (const file of [...globalThis.app.vault.getFiles()]) {
      if (file.path === "03 English/Vocabulary/hello.md" || file.path.startsWith("07 Attachments/Audio/hello.")) {
        await globalThis.app.vault.delete(file, true);
        continue;
      }
      if (!file.path.startsWith("01 Programming/Concepts/") || file.extension !== "md") continue;
      const text = await globalThis.app.vault.read(file);
      if (text.includes("测试操作系统进程调度")) await globalThis.app.vault.delete(file, true);
    }
    await globalThis.app.plugins.getPlugin("knowledge-notebook-tools").language.clearCache();
  });
}

async function openFile(path, mode) {
  await page.evaluate(async ({ path, mode }) => {
    const file = globalThis.app.vault.getFileByPath(path);
    if (!file) throw new Error(`Missing file: ${path}`);
    const leaf = globalThis.app.workspace.getLeaf(true);
    await leaf.openFile(file);
    if (leaf.view?.getMode?.() !== mode) globalThis.app.commands.executeCommandById("markdown:toggle-preview");
  }, { path, mode });
  await page.waitForTimeout(350);
}

async function readVaultFile(path) {
  return page.evaluate(async (path) => {
    const file = globalThis.app.vault.getFileByPath(path);
    if (!file) throw new Error(`Missing file: ${path}`);
    return globalThis.app.vault.read(file);
  }, path);
}

async function waitForVaultText(path, expected, timeout) {
  const deadline = Date.now() + timeout;
  let text = "";
  while (Date.now() < deadline) {
    text = await readVaultFile(path);
    if (text.includes(expected)) return text;
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  throw new Error(`Timed out waiting for ${JSON.stringify(expected)} in ${path}: ${JSON.stringify(text.slice(-700))}`);
}

async function attachmentAudioFiles() {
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
  const viewport = await page.evaluate(() => ({ width: innerWidth, height: innerHeight, bodyWidth: document.documentElement.scrollWidth }));
  assert(result.rect.x >= -1 && result.rect.right <= viewport.width + 1, `${name} exceeds viewport: ${JSON.stringify({ result, viewport })}`);
  assert(result.scrollWidth <= result.clientWidth + 2, `${name} has horizontal overflow: ${JSON.stringify(result)}`);
  assert(viewport.bodyWidth <= viewport.width + 2, `Document has horizontal overflow: ${JSON.stringify(viewport)}`);
}

async function expectText(locator, expected) {
  const text = await locator.innerText();
  assert(text.includes(expected), `Expected ${JSON.stringify(expected)} in ${JSON.stringify(text)}`);
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}
