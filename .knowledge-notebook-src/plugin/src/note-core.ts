export interface NoteBlueprint {
  id: string;
  label: string;
  folder: string;
  template: string;
}

export const NOTE_BLUEPRINTS: readonly NoteBlueprint[] = [
  { id: "inbox", label: "Inbox 快速记录", folder: "00 Inbox", template: "06 Templates/Inbox Template.md" },
  { id: "concept", label: "编程概念", folder: "01 Programming/Concepts", template: "06 Templates/Concept Template.md" },
  { id: "language", label: "编程语言", folder: "01 Programming/Languages", template: "06 Templates/Programming Language Template.md" },
  { id: "tool", label: "开发工具", folder: "01 Programming/Tools", template: "06 Templates/Tool Template.md" },
  { id: "snippet", label: "代码片段", folder: "01 Programming/Snippets", template: "06 Templates/Code Snippet Template.md" },
  { id: "paper", label: "论文研究", folder: "02 Research/Papers", template: "06 Templates/Paper Template.md" },
  { id: "english", label: "英语学习", folder: "03 English/Notes", template: "06 Templates/English Learning Template.md" },
  { id: "word", label: "英语单词", folder: "03 English/Vocabulary", template: "06 Templates/Word Card Template.md" },
  { id: "project", label: "项目实践", folder: "04 Projects", template: "06 Templates/Project Template.md" },
  { id: "book", label: "书籍笔记", folder: "05 Reference/Books", template: "06 Templates/Book Template.md" },
  { id: "documentation", label: "技术文档", folder: "05 Reference/Docs", template: "06 Templates/Documentation Template.md" },
  { id: "repository", label: "代码仓库阅读", folder: "01 Programming/Tools", template: "06 Templates/Repo Reading Template.md" },
  { id: "article", label: "技术文章", folder: "05 Reference/Docs", template: "06 Templates/Technical Article Template.md" },
  { id: "video", label: "视频学习", folder: "05 Reference", template: "06 Templates/Video Note Template.md" },
  { id: "blog", label: "博客草稿", folder: "11 Blog/Drafts", template: "06 Templates/Blog Post Template.md" },
];

const WINDOWS_RESERVED = /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])$/iu;

export function normalizeEnglishFileName(input: string): string {
  let value = input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/gu, "")
    .replace(/&(?:amp|quot|apos|lt|gt);/giu, "-")
    .toLocaleLowerCase()
    .replace(/['’]/gu, "")
    .replace(/[^a-z0-9]+/gu, "-")
    .replace(/-{2,}/gu, "-")
    .replace(/^-|-$/gu, "")
    .slice(0, 96)
    .replace(/-$/gu, "");
  if (WINDOWS_RESERVED.test(value)) value = `note-${value}`;
  return value;
}

function yamlString(value: string): string {
  return JSON.stringify(value.normalize("NFC").trim());
}

export function applyNoteTemplate(template: string, fileTitle: string, chineseAlias: string, now = new Date()): string {
  const date = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
  const chineseDate = `${now.getFullYear()}年${String(now.getMonth() + 1).padStart(2, "0")}月${String(now.getDate()).padStart(2, "0")}日`;
  let output = template
    .split('<% tp.date.now("YYYY-MM-DD") %>').join(date)
    .split('<% tp.date.now("YYYY年MM月DD日") %>').join(chineseDate)
    .split("<% tp.file.title %>").join(fileTitle);
  output = output.replace(/^aliases:\s*\n(?:[ \t]+-\s*\n)?/mu, `aliases:\n  - ${yamlString(chineseAlias)}\n`);
  return output.replace(/\r\n?/gu, "\n").replace(/\n*$/u, "\n");
}
