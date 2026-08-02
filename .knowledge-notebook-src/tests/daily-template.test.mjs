import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import test from "node:test";

const vault = resolve(import.meta.dirname, "..", "..");

test("QuickAdd routes journals and Templater renders their content", async () => {
  const dailyTemplate = await readFile(resolve(vault, "06 Templates/Daily Note Template.md"), "utf8");
  const weeklyTemplate = await readFile(resolve(vault, "06 Templates/Weekly Review Template.md"), "utf8");
  assert.match(dailyTemplate, /<%\s*tp\.date\.now\("YYYY年MM月DD日"\)\s*%>/u);
  assert.match(dailyTemplate, /<%\s*tp\.date\.now\("YYYY-MM-DD"\)\s*%>/u);
  assert.match(weeklyTemplate, /<%\s*tp\.file\.title\s*%>/u);

  for (const configDir of [".obsidian", ".obsidian-mobile"]) {
    const core = JSON.parse(await readFile(resolve(vault, configDir, "core-plugins.json"), "utf8"));
    assert.equal(core["daily-notes"], false, `${configDir}: core Daily Notes must be disabled`);
    assert.equal(core.templates, false, `${configDir}: core Templates must be disabled`);
    await assert.rejects(access(resolve(vault, configDir, "daily-notes.json")));

    const quickAdd = JSON.parse(await readFile(resolve(vault, configDir, "plugins", "quickadd", "data.json"), "utf8"));
    assert.deepEqual(quickAdd.choices.map((choice) => choice.id), ["kn-daily", "kn-weekly", "kn-capture"]);

    const daily = quickAdd.choices.find((choice) => choice.id === "kn-daily");
    assert.equal(daily.templatePath, "06 Templates/Daily Note Template.md");
    assert.equal(daily.folder.enabled, false);
    assert.deepEqual(daily.folder.folders, []);
    assert.equal(daily.fileNameFormat.format, "08 Journal/Daily/{{DATE:YYYY}}/{{DATE:MM}}/{{DATE:YYYY-MM-DD}}");
    assert.deepEqual(daily.fileExistsBehavior, { kind: "apply", mode: "doNothing" });

    const weekly = quickAdd.choices.find((choice) => choice.id === "kn-weekly");
    assert.equal(weekly.templatePath, "06 Templates/Weekly Review Template.md");
    assert.equal(weekly.folder.enabled, false);
    assert.deepEqual(weekly.folder.folders, []);
    assert.equal(weekly.fileNameFormat.format, "08 Journal/Weekly/{{DATE:gggg}}/{{DATE:gggg-[W]ww}}");
    assert.deepEqual(weekly.fileExistsBehavior, { kind: "apply", mode: "doNothing" });

    const capture = quickAdd.choices.find((choice) => choice.id === "kn-capture");
    assert.equal(capture.captureTo, "08 Journal/Daily/{{DATE:YYYY}}/{{DATE:MM}}/{{DATE:YYYY-MM-DD}}.md");
    assert.equal(capture.createFileIfItDoesntExist.template, daily.templatePath);
    assert.equal(capture.insertAfter.after, "## 捕获");

    const templater = JSON.parse(await readFile(resolve(vault, configDir, "plugins", "templater-obsidian", "data.json"), "utf8"));
    assert.equal(templater.trigger_on_file_creation, false);
  }
});

test("desktop shortcuts are unique, workflow-complete, and Vim-safe", async () => {
  const app = JSON.parse(await readFile(resolve(vault, ".obsidian", "app.json"), "utf8"));
  const mobileApp = JSON.parse(await readFile(resolve(vault, ".obsidian-mobile", "app.json"), "utf8"));
  assert.equal(app.vimMode, true);
  assert.equal(mobileApp.vimMode, true);

  const hotkeys = JSON.parse(await readFile(resolve(vault, ".obsidian", "hotkeys.json"), "utf8"));
  const required = {
    "knowledge-notebook-tools:create-note-from-chinese-title": "Mod+Shift+N",
    "quickadd:choice:kn-daily": "Mod+Shift+D",
    "quickadd:choice:kn-weekly": "Mod+Shift+J",
    "quickadd:choice:kn-capture": "Mod+Shift+A",
    "quickadd:runQuickAdd": "Mod+Shift+Q",
    "obsidian-spaced-repetition:srs-review-flashcards": "Mod+Shift+R",
    "knowledge-notebook-tools:lookup-word": "Mod+Shift+K",
    "knowledge-notebook-tools:translate-selection": "Mod+Shift+U",
    "file-explorer:reveal-active-file": "Mod+Shift+E",
    "outline:open": "Mod+Shift+O",
    "backlink:open": "Mod+Shift+B",
    "knowledge-sync:open-source-control": "Mod+Shift+G",
    "knowledge-notebook-tools:run-preflight": "Mod+Shift+L",
  };
  const seen = new Map();
  for (const [command, bindings] of Object.entries(hotkeys)) {
    for (const binding of bindings) {
      const combo = [...binding.modifiers, binding.key].join("+");
      assert(!seen.has(combo), `${combo} is assigned to both ${seen.get(combo)} and ${command}`);
      seen.set(combo, command);
    }
  }
  for (const [command, combo] of Object.entries(required)) {
    assert.equal(hotkeys[command]?.length, 1, `${command} must have one binding`);
    assert.equal([...hotkeys[command][0].modifiers, hotkeys[command][0].key].join("+"), combo);
  }
  assert.equal("daily-notes" in hotkeys, false);
  for (const command of [
    "file-explorer:new-file",
    "file-explorer:new-file-in-new-pane",
    "templater-obsidian:insert-templater",
    "templater-obsidian:replace-in-file-templater",
    "templater-obsidian:jump-to-next-cursor-location",
    "templater-obsidian:create-new-note-from-template",
  ]) assert.deepEqual(hotkeys[command], [], `${command} must not bypass the controlled workflow`);
});
