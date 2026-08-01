import { GFM, parser } from "@lezer/markdown";
import type { SyntaxNode } from "@lezer/common";

export type Severity = "warning" | "error";

export interface Diagnostic {
  code: string;
  message: string;
  from: number;
  to: number;
  severity: Severity;
}

export interface TextEdit {
  from: number;
  to: number;
  insert: string;
}

export interface FormatResult {
  text: string;
  edits: TextEdit[];
  diagnostics: Diagnostic[];
  skippedRanges: ReadonlyArray<readonly [number, number]>;
}

const markdownParser = parser.configure(GFM);
const protectedNodeNames = new Set([
  "FencedCode",
  "CodeBlock",
  "InlineCode",
  "URL",
  "Autolink",
  "Link",
  "Image",
  "HTMLBlock",
  "HTMLTag",
]);

const HAN = "\\p{Script=Han}";
const LATIN_NUMBER = "A-Za-z0-9";

function addRange(ranges: Array<[number, number]>, from: number, to: number): void {
  if (to > from) ranges.push([from, to]);
}

function walk(node: SyntaxNode, ranges: Array<[number, number]>): void {
  if (protectedNodeNames.has(node.name)) {
    addRange(ranges, node.from, node.to);
    return;
  }
  let child = node.firstChild;
  while (child) {
    walk(child, ranges);
    child = child.nextSibling;
  }
}

function lineRanges(text: string): Array<[number, number]> {
  const ranges: Array<[number, number]> = [];
  const lines = text.split(/(?<=\n)/u);
  let offset = 0;
  let inYaml = false;
  let inMath = false;
  let inQuiz = false;
  let formatDisabled = false;

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index] ?? "";
    const bare = line.replace(/\r?\n$/u, "");
    const trimmed = bare.trim();
    const startsYaml = index === 0 && trimmed === "---";
    if (startsYaml) inYaml = true;
    if (trimmed === "<!-- kn-format: off -->") formatDisabled = true;
    if (trimmed === "$$") inMath = !inMath;
    if (/^```kn-(?:quiz|answer)\s*$/u.test(trimmed)) inQuiz = true;

    const extensionLine =
      inYaml ||
      inMath ||
      inQuiz ||
      formatDisabled ||
      /^\s*(?:>|\|)/u.test(bare) ||
      /^\s*!?\[\[[\s\S]*\]\]/u.test(bare) ||
      /<!--SR:[\s\S]*?-->/u.test(bare) ||
      /\^[-\w]+\s*$/u.test(bare) ||
      /^\s*(?:\?|:::+)\s*$/u.test(bare) ||
      /<%[\s\S]*?%>/u.test(bare) ||
      /^\s*```(?:dataview|dataviewjs|mermaid|query|tasks)\b/iu.test(bare);
    if (extensionLine) addRange(ranges, offset, offset + line.length);

    if (inYaml && index > 0 && trimmed === "---") inYaml = false;
    if (inQuiz && trimmed === "```" && !/^```kn-/u.test(trimmed)) inQuiz = false;
    if (trimmed === "<!-- kn-format: on -->") formatDisabled = false;
    offset += line.length;
  }
  return ranges;
}

function inlineRanges(text: string): Array<[number, number]> {
  const ranges: Array<[number, number]> = [];
  const patterns = [
    /!?\[\[[^\]\n]+\]\]/gu,
    /\$[^$\n]+\$/gu,
    /https?:\/\/[^\s<>]+/gu,
    /(?:[A-Za-z]:\\|\.{0,2}\/)[^\s<>]+/gu,
    /<%[\s\S]*?%>/gu,
    /<!--(?:[\s\S]*?)-->/gu,
  ];
  for (const pattern of patterns) {
    for (const match of text.matchAll(pattern)) {
      if (match.index !== undefined) addRange(ranges, match.index, match.index + match[0].length);
    }
  }
  return ranges;
}

function cardRanges(text: string): Array<[number, number]> {
  const lines = text.split(/(?<=\n)/u);
  const offsets: number[] = [];
  let offset = 0;
  for (const line of lines) { offsets.push(offset); offset += line.length; }
  const ranges: Array<[number, number]> = [];
  for (let index = 0; index < lines.length; index += 1) {
    if ((lines[index] ?? "").trim() !== "?") continue;
    let start = index;
    while (start > 0 && (lines[start - 1] ?? "").trim() !== "") start -= 1;
    let end = index + 1;
    while (end < lines.length && (lines[end] ?? "").trim() !== "") end += 1;
    addRange(ranges, offsets[start] ?? 0, end < lines.length ? offsets[end] ?? text.length : text.length);
  }
  return ranges;
}

function mergeRanges(ranges: Array<[number, number]>): Array<[number, number]> {
  ranges.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const merged: Array<[number, number]> = [];
  for (const range of ranges) {
    const previous = merged[merged.length - 1];
    if (!previous || range[0] > previous[1]) merged.push([...range]);
    else previous[1] = Math.max(previous[1], range[1]);
  }
  return merged;
}

export function protectedRanges(text: string): Array<[number, number]> {
  const ranges: Array<[number, number]> = [];
  walk(markdownParser.parse(text).topNode, ranges);
  ranges.push(...lineRanges(text), ...inlineRanges(text), ...cardRanges(text));
  return mergeRanges(ranges);
}

function normalizePlainText(text: string, atDocumentEnd: boolean): string {
  let result = text;
  result = result.replace(/[ \t]+(?=\r?\n)/gu, "");
  if (atDocumentEnd) result = result.replace(/[ \t]+$/u, "");
  result = result.replace(new RegExp(`(${HAN})([${LATIN_NUMBER}])`, "gu"), "$1 $2");
  result = result.replace(new RegExp(`([${LATIN_NUMBER}])(${HAN})`, "gu"), "$1 $2");
  result = result.replace(/ {2,}/gu, " ");
  return result;
}

function minimalEdit(original: string, replacement: string, base: number): TextEdit | null {
  if (original === replacement) return null;
  let prefix = 0;
  const limit = Math.min(original.length, replacement.length);
  while (prefix < limit && original[prefix] === replacement[prefix]) prefix += 1;
  let suffix = 0;
  while (
    suffix < original.length - prefix &&
    suffix < replacement.length - prefix &&
    original[original.length - suffix - 1] === replacement[replacement.length - suffix - 1]
  ) suffix += 1;
  return {
    from: base + prefix,
    to: base + original.length - suffix,
    insert: replacement.slice(prefix, replacement.length - suffix),
  };
}

export function applyTextEdits(text: string, edits: readonly TextEdit[]): string {
  return [...edits]
    .sort((a, b) => b.from - a.from)
    .reduce((current, edit) => current.slice(0, edit.from) + edit.insert + current.slice(edit.to), text);
}

export function formatMarkdown(text: string): FormatResult {
  const ranges = protectedRanges(text);
  const edits: TextEdit[] = [];
  let cursor = 0;
  for (const [from, to] of [...ranges, [text.length, text.length] as [number, number]]) {
    if (from > cursor) {
      const source = text.slice(cursor, from);
      const edit = minimalEdit(source, normalizePlainText(source, from === text.length), cursor);
      if (edit) edits.push(edit);
    }
    cursor = Math.max(cursor, to);
  }

  let formatted = applyTextEdits(text, edits);
  const desiredEnding = formatted.length === 0 ? "" : formatted.replace(/(?:\r?\n)*$/u, "\n");
  if (formatted !== desiredEnding) {
    const originalTail = text.match(/(?:\r?\n)*$/u)?.[0] ?? "";
    edits.push({ from: text.length - originalTail.length, to: text.length, insert: "\n" });
    formatted = applyTextEdits(text, edits);
  }

  const diagnostics: Diagnostic[] = [];
  const conflictPattern = /^(?:<<<<<<<|=======|>>>>>>>)(?: .*)?$/gmu;
  for (const match of formatted.matchAll(conflictPattern)) {
    diagnostics.push({
      code: "GIT-CONFLICT-001",
      message: "检测到未解决的 Git 冲突标记；已跳过自动处理。",
      from: match.index ?? 0,
      to: (match.index ?? 0) + match[0].length,
      severity: "error",
    });
  }
  return { text: formatted, edits, diagnostics, skippedRanges: ranges };
}

export function onlyScheduleCommentsChanged(before: string, after: string): boolean {
  const strip = (value: string): string => value.replace(/<!--SR:[\s\S]*?-->/gu, "");
  return before !== after && strip(before) === strip(after);
}
