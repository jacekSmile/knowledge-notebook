import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import test from "node:test";

const vault = resolve(import.meta.dirname, "..", "..");

test("Daily Notes and QuickAdd share a native date template without unresolved Templater code", async () => {
  const template = await readFile(resolve(vault, "06 Templates/Daily Note Template.md"), "utf8");
  assert.doesNotMatch(template, /<%/u);
  assert.match(template, /\{\{date:YYYY年MM月DD日\}\}/u);
  assert.match(template, /\{\{date:YYYY-MM-DD\}\}/u);

  const rendered = template
    .replaceAll("{{date:YYYY年MM月DD日}}", "2026年08月02日")
    .replaceAll("{{date:YYYY-MM-DD}}", "2026-08-02");
  assert.doesNotMatch(rendered, /\{\{date:/u);
  assert.match(rendered, /^  - 2026年08月02日$/mu);
  assert.match(rendered, /^created: 2026-08-02$/mu);
  assert.match(rendered, /^# 2026-08-02$/mu);

  for (const configDir of [".obsidian", ".obsidian-mobile"]) {
    const dailyNotes = JSON.parse(await readFile(resolve(vault, configDir, "daily-notes.json"), "utf8"));
    const quickAdd = JSON.parse(await readFile(resolve(vault, configDir, "plugins", "quickadd", "data.json"), "utf8"));
    const capture = quickAdd.choices.find((choice) => choice.id === "kn-capture");
    assert.equal(dailyNotes.template, "06 Templates/Daily Note Template.md");
    assert.equal(capture?.createFileIfItDoesntExist?.template, dailyNotes.template);
  }
});
