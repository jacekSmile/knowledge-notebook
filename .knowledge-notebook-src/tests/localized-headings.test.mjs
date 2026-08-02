import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { resolve } from "node:path";
import test from "node:test";

const vault = resolve(import.meta.dirname, "..", "..");
const navigationPages = [
  "Home.md",
  "01 Programming/Programming MOC.md",
  "02 Research/Research MOC.md",
  "03 English/English MOC.md",
  "04 Projects/Projects MOC.md",
  "05 Reference/Reference MOC.md",
  "09 Review/Review Hub.md",
  "11 Blog/Blog MOC.md",
];

test("Home, MOC, and template level-two headings are readable Chinese", async () => {
  const templates = (await readdir(resolve(vault, "06 Templates")))
    .filter((name) => name.endsWith(".md"))
    .map((name) => `06 Templates/${name}`);
  for (const path of [...navigationPages, ...templates]) {
    const text = await readFile(resolve(vault, path), "utf8");
    for (const match of text.matchAll(/^## (.+)$/gmu)) {
      const heading = match[1].trim();
      assert.match(heading, /\p{Script=Han}/u, `${path}: level-two heading is not Chinese: ${heading}`);
      assert.doesNotMatch(heading, /[A-Za-z]/u, `${path}: level-two heading still contains English: ${heading}`);
    }
  }
});

test("programming navigation has a matching structured creator for every section", async () => {
  const source = await readFile(resolve(vault, ".knowledge-notebook-src/plugin/src/note-core.ts"), "utf8");
  for (const [id, folder, template] of [
    ["concept", "01 Programming/Concepts", "06 Templates/Concept Template.md"],
    ["language", "01 Programming/Languages", "06 Templates/Programming Language Template.md"],
    ["tool", "01 Programming/Tools", "06 Templates/Tool Template.md"],
    ["snippet", "01 Programming/Snippets", "06 Templates/Code Snippet Template.md"],
  ]) {
    assert(source.includes(`id: "${id}"`), `missing note type: ${id}`);
    assert(source.includes(`folder: "${folder}"`), `missing destination: ${folder}`);
    await readFile(resolve(vault, template), "utf8");
  }
});
