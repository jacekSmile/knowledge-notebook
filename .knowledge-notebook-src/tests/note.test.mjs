import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { applyNoteTemplate, normalizeEnglishFileName, NOTE_BLUEPRINTS } from "../build/test-entry.mjs";

test("normalizes translated titles into cross-platform safe English filenames", () => {
  assert.equal(normalizeEnglishFileName("Python Object-Oriented Programming (OOP)"), "python-object-oriented-programming-oop");
  assert.equal(normalizeEnglishFileName("  Café & naïve files  "), "cafe-naive-files");
  assert.equal(normalizeEnglishFileName("CON"), "note-con");
  assert.equal(normalizeEnglishFileName("中文标题"), "");
});

test("creates an English-titled note while preserving the full Chinese alias", () => {
  const template = `---\naliases:\n  -\ntags:\n  - type/concept\ncreated: <% tp.date.now("YYYY-MM-DD") %>\n---\n\n# <% tp.file.title %>\n`;
  const result = applyNoteTemplate(template, "python-object-model", "Python 对象模型：类型与实例", new Date(2026, 7, 1));
  assert.match(result, /aliases:\n  - "Python 对象模型：类型与实例"/u);
  assert.match(result, /created: 2026-08-01/u);
  assert.match(result, /# python-object-model/u);
  assert.equal(result.endsWith("\n"), true);
});

test("every Chinese-title entry has a reusable template with supported placeholders", async () => {
  const vault = resolve(import.meta.dirname, "..", "..");
  for (const blueprint of NOTE_BLUEPRINTS) {
    const template = await readFile(resolve(vault, blueprint.template), "utf8");
    const result = applyNoteTemplate(template, "safe-english-title", "完整中文标题", new Date(2026, 7, 1));
    assert.equal(result.includes("<%"), false, blueprint.template);
    assert.match(result, /aliases:\n  - "完整中文标题"/u, blueprint.template);
  }
});
