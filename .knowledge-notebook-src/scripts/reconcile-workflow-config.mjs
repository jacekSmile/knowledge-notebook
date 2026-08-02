import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const vault = resolve(import.meta.dirname, "..", "..");

const daily = {
  id: "kn-daily",
  name: "1 今日日志",
  type: "Template",
  command: true,
  templatePath: "06 Templates/Daily Note Template.md",
  fileNameFormat: {
    enabled: true,
    format: "{{DATE:YYYY}}/{{DATE:MM}}/{{DATE:YYYY-MM-DD}}",
  },
  folder: {
    enabled: true,
    folders: ["08 Journal/Daily"],
    chooseWhenCreatingNote: false,
    createInSameFolderAsActiveFile: false,
    chooseFromSubfolders: false,
  },
  appendLink: false,
  openFile: true,
  fileOpening: {
    location: "tab",
    direction: "vertical",
    mode: "source",
    focus: true,
  },
  fileExistsBehavior: {
    kind: "apply",
    mode: "doNothing",
  },
};

const weekly = {
  id: "kn-weekly",
  name: "2 本周复盘",
  type: "Template",
  command: true,
  templatePath: "06 Templates/Weekly Review Template.md",
  fileNameFormat: {
    enabled: true,
    format: "{{DATE:gggg}}/{{DATE:gggg-[W]ww}}",
  },
  folder: {
    enabled: true,
    folders: ["08 Journal/Weekly"],
    chooseWhenCreatingNote: false,
    createInSameFolderAsActiveFile: false,
    chooseFromSubfolders: false,
  },
  appendLink: false,
  openFile: true,
  fileOpening: {
    location: "tab",
    direction: "vertical",
    mode: "source",
    focus: true,
  },
  fileExistsBehavior: {
    kind: "apply",
    mode: "doNothing",
  },
};

const capture = {
  id: "kn-capture",
  name: "3 追加到今日日志",
  type: "Capture",
  command: true,
  captureTo: "08 Journal/Daily/{{DATE:YYYY}}/{{DATE:MM}}/{{DATE:YYYY-MM-DD}}.md",
  captureToActiveFile: false,
  createFileIfItDoesntExist: {
    enabled: true,
    createWithTemplate: true,
    template: "06 Templates/Daily Note Template.md",
  },
  format: {
    enabled: true,
    format: "- `{{DATE:HH:mm}}` {{VALUE}}",
  },
  insertAfter: {
    enabled: true,
    after: "## Capture",
    insertAtEnd: true,
    considerSubsections: false,
    createIfNotFound: true,
    createIfNotFoundLocation: "bottom",
  },
  prepend: false,
  task: false,
  openFile: false,
  openFileInNewTab: {
    enabled: false,
    direction: "vertical",
    focus: true,
  },
  openFileInMode: "default",
  fileOpening: {
    location: "tab",
    direction: "vertical",
    focus: true,
    mode: "default",
  },
};

for (const configDir of [".obsidian", ".obsidian-mobile"]) {
  const path = resolve(vault, configDir, "plugins", "quickadd", "data.json");
  const data = JSON.parse(await readFile(path, "utf8"));
  data.choices = [daily, weekly, capture];
  await writeFile(path, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}
