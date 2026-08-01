import test from "node:test";
import assert from "node:assert/strict";
import { applyTextEdits, formatMarkdown, onlyScheduleCommentsChanged, protectedRanges } from "../build/test-entry.mjs";

test("formats only unprotected plain text and is idempotent", () => {
  const input = `---\naliases: [中文Alias]\n---\n\nPython学习  很重要  \n\n\`a中文b\` and [链接中文](https://example.com/a中文b)\n\n<!--SR:!fsrs,2026-08-01,3,250-->\n`;
  const first = formatMarkdown(input);
  assert.equal(applyTextEdits(input, first.edits), first.text);
  assert.equal(first.text.includes("Python 学习 很重要"), true);
  assert.equal(first.text.includes("`a中文b`"), true);
  assert.equal(first.text.includes("https://example.com/a中文b"), true);
  assert.equal(first.text.includes("<!--SR:!fsrs,2026-08-01,3,250-->"), true);
  const second = formatMarkdown(first.text);
  assert.equal(second.text, first.text);
  assert.equal(second.edits.length, 0);
});

test("editor edits reproduce output when spacing and final newlines both change", () => {
  const input = "学习Python 3  \n\n";
  const result = formatMarkdown(input);
  assert.equal(result.text, "学习 Python 3\n");
  assert.equal(applyTextEdits(input, result.edits), result.text);
});

test("keeps the structural space before protected inline syntax", () => {
  const input = "- `00:00`\nRead [the source](https://example.com) now.\n";
  const result = formatMarkdown(input);
  assert.equal(result.text, input);
  assert.equal(result.edits.length, 0);
});

test("protects fenced code, YAML, tables, wiki links, cards, math and Templater", () => {
  const blocks = [
    "---\nkey: 中文ABC\n---",
    "```js\nconst 中文A=1;  \n```",
    "| 中文A | B中文 |",
    "[[中文ABC]]",
    "$$\n中文ABC\n$$",
    "<% tp.file.title %>",
    "问题中文ABC\n?\n答案中文ABC",
  ];
  const input = `${blocks.join("\n\n")}\n`;
  assert.equal(formatMarkdown(input).text, input);
  assert.ok(protectedRanges(input).length >= 6);
});

test("does not treat SR-only changes as body edits", () => {
  assert.equal(onlyScheduleCommentsChanged("A\n<!--SR:x-->\n", "A\n<!--SR:y-->\n"), true);
  assert.equal(onlyScheduleCommentsChanged("A\n", "B\n"), false);
});

test("random protected payloads remain byte-identical", () => {
  let seed = 0x12345678;
  const next = () => (seed = (seed * 1664525 + 1013904223) >>> 0);
  for (let index = 0; index < 250; index += 1) {
    const payload = Array.from({ length: 24 }, () => String.fromCharCode(33 + (next() % 80))).join("");
    const input = `---\nraw: ${payload}\n---\n\n\`\`\`text\n${payload}\n\`\`\`\n\n<!-- ${payload} -->\n`;
    const output = formatMarkdown(input).text;
    assert.ok(output.includes(`raw: ${payload}`));
    assert.ok(output.includes(`\n${payload}\n`));
    assert.ok(output.includes(`<!-- ${payload} -->`));
  }
});
