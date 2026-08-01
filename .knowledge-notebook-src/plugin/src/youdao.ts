type LooseRecord = Record<string, any>;

export interface YoudaoExample {
  english: string;
  chinese: string;
  source: string;
  sourceUrl: string;
  voiceKey: string;
  translationProvider?: string;
}

export interface YoudaoDefinition {
  source: string;
  partOfSpeech: string;
  definition: string;
  chinese: string;
  examples: YoudaoExample[];
}

export interface YoudaoData {
  word: string;
  ukPhonetic: string;
  usPhonetic: string;
  ukVoiceKey: string;
  usVoiceKey: string;
  meanings: Array<{ partOfSpeech: string; chinese: string }>;
  forms: Array<{ name: string; value: string }>;
  exams: string[];
  definitions: YoudaoDefinition[];
  etymology: Array<{ meaning: string; analysis: string }>;
  examples: YoudaoExample[];
  phrases: Array<{ phrase: string; chinese: string }>;
  synonyms: Array<{ partOfSpeech: string; chinese: string; words: string[] }>;
  comparisons: Array<{ headwords: string[]; usages: Array<{ word: string; usage: string }> }>;
  webTranslations: Array<{ term: string; values: string[] }>;
  templates: string[];
  encyclopedia: string[];
  encyclopediaUrl: string;
}

export interface YoudaoLookupResult {
  data: YoudaoData;
  source: "youdao-api" | "youdao-page";
  sourceUrl: string;
  cached: boolean;
}

export interface SavedAudio {
  uk: string;
  us: string;
  examples: string[];
}

const asArray = <T>(value: T | T[] | null | undefined): T[] => value == null ? [] : Array.isArray(value) ? value : [value];

function sanitizeDictionaryText(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .normalize("NFC")
    .replace(/<[^>]+>/gu, "")
    .replace(/we are pirates,?\s*these data are stolen from youdao\s*/giu, "")
    .replace(/[\u200B-\u200D\u2060\uFEFF]/gu, "")
    .replace(/\s+/gu, " ")
    .trim();
}

export function cleanDictionaryText(value: unknown): string {
  let text = sanitizeDictionaryText(value)
    .replace(/\s+([,.;:!?，。！？；：、）】》」』])/gu, "$1")
    .replace(/([（【《「『(])\s+/gu, "$1")
    .replace(/\s+\)/gu, ")");
  if (!/\p{Script=Han}/u.test(text)) return text;
  text = text
    .replace(/\.{3,}/gu, "……")
    .replace(/…(?:\s*…)+/gu, "……")
    .replace(/[()]/gu, (character) => character === "(" ? "（" : "）")
    .replace(/;/gu, "；")
    .replace(/:/gu, "：")
    .replace(/\?/gu, "？")
    .replace(/!/gu, "！")
    .replace(/(?<=\p{Script=Han})\s*,\s*/gu, "，")
    .replace(/\s*,\s*(?=\p{Script=Han})/gu, "，")
    .replace(/(?<=\p{Script=Han})\.(?=$)/gu, "。")
    .replace(/\s*([，。！？；：、…])\s*/gu, "$1")
    .replace(/\s*（\s*/gu, "（")
    .replace(/\s*）\s*/gu, "）")
    .replace(/(?<=\p{Script=Han})\s+(?=\p{Script=Han})/gu, "")
    .replace(/\s+/gu, " ")
    .trim();
  return text;
}

export function safeEnglishWord(value: string): string {
  return value
    .normalize("NFKC")
    .trim()
    .toLocaleLowerCase()
    .replace(/[^a-z0-9' -]/gu, "")
    .replace(/\s+/gu, " ")
    .slice(0, 80);
}

function emptyData(word: string): YoudaoData {
  return {
    word,
    ukPhonetic: "",
    usPhonetic: "",
    ukVoiceKey: "",
    usVoiceKey: "",
    meanings: [],
    forms: [],
    exams: [],
    definitions: [],
    etymology: [],
    examples: [],
    phrases: [],
    synonyms: [],
    comparisons: [],
    webTranslations: [],
    templates: [],
    encyclopedia: [],
    encyclopediaUrl: "",
  };
}

export function normalizeYoudaoData(data: YoudaoData): YoudaoData {
  return {
    word: safeEnglishWord(data.word) || cleanDictionaryText(data.word),
    ukPhonetic: cleanDictionaryText(data.ukPhonetic),
    usPhonetic: cleanDictionaryText(data.usPhonetic),
    ukVoiceKey: cleanVoiceKey(data.ukVoiceKey),
    usVoiceKey: cleanVoiceKey(data.usVoiceKey),
    meanings: data.meanings.map((item) => ({
      partOfSpeech: cleanDictionaryText(item.partOfSpeech),
      chinese: cleanDictionaryText(item.chinese),
    })),
    forms: data.forms.map((item) => ({ name: cleanDictionaryText(item.name), value: cleanDictionaryText(item.value) })),
    exams: data.exams.map(cleanDictionaryText).filter(Boolean),
    definitions: data.definitions.map((item) => ({
      source: cleanDictionaryText(item.source),
      partOfSpeech: cleanDictionaryText(item.partOfSpeech),
      definition: cleanDictionaryText(item.definition),
      chinese: cleanDictionaryText(item.chinese),
      examples: item.examples.map((example) => ({
        english: cleanDictionaryText(example.english),
        chinese: cleanDictionaryText(example.chinese),
        source: cleanDictionaryText(example.source),
        sourceUrl: example.sourceUrl,
        voiceKey: cleanVoiceKey(example.voiceKey),
        ...(example.translationProvider ? { translationProvider: cleanDictionaryText(example.translationProvider) } : {}),
      })),
    })),
    etymology: data.etymology.map((item) => ({ meaning: cleanDictionaryText(item.meaning), analysis: cleanDictionaryText(item.analysis) })),
    examples: data.examples.map((example) => ({
      english: cleanDictionaryText(example.english),
      chinese: cleanDictionaryText(example.chinese),
      source: cleanDictionaryText(example.source),
      sourceUrl: example.sourceUrl,
      voiceKey: cleanVoiceKey(example.voiceKey),
      ...(example.translationProvider ? { translationProvider: cleanDictionaryText(example.translationProvider) } : {}),
    })),
    phrases: data.phrases.map((item) => ({ phrase: cleanDictionaryText(item.phrase), chinese: cleanDictionaryText(item.chinese) })),
    synonyms: data.synonyms.map((item) => ({
      partOfSpeech: cleanDictionaryText(item.partOfSpeech),
      chinese: cleanDictionaryText(item.chinese),
      words: item.words.map(cleanDictionaryText).filter(Boolean),
    })),
    comparisons: data.comparisons.map((item) => ({
      headwords: item.headwords.map(cleanDictionaryText).filter(Boolean),
      usages: item.usages.map((usage) => ({ word: cleanDictionaryText(usage.word), usage: cleanDictionaryText(usage.usage) })),
    })),
    webTranslations: data.webTranslations.map((item) => ({
      term: cleanDictionaryText(item.term),
      values: item.values.map(cleanDictionaryText).filter(Boolean),
    })),
    templates: data.templates.map(cleanDictionaryText).filter(Boolean),
    encyclopedia: data.encyclopedia.map(cleanDictionaryText).filter(Boolean),
    encyclopediaUrl: data.encyclopediaUrl,
  };
}

function buildTemplates(word: string, definitions: YoudaoDefinition[]): string[] {
  if (!word) return [];
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&");
  const pattern = new RegExp(`\\b${escaped}(?:s|es|ed|ing|d)?\\b`, "giu");
  const templates = new Set<string>();
  for (const definition of definitions) {
    for (const example of definition.examples) {
      pattern.lastIndex = 0;
      if (pattern.test(example.english)) templates.add(example.english.replace(pattern, "~"));
    }
  }
  return [...templates].slice(0, 10);
}

export function parseYoudaoJson(raw: unknown, fallbackWord: string): YoudaoData | null {
  if (!raw || typeof raw !== "object") return null;
  const data = raw as LooseRecord;
  const ecWord = asArray<LooseRecord>(data.ec?.word)[0] ?? asArray<LooseRecord>(data.simple?.word)[0];
  const result = emptyData(fallbackWord);

  if (ecWord) {
    result.word = cleanDictionaryText(ecWord["return-phrase"]) || fallbackWord;
    result.ukPhonetic = cleanDictionaryText(ecWord.ukphone) ? `/${cleanDictionaryText(ecWord.ukphone)}/` : "";
    result.usPhonetic = cleanDictionaryText(ecWord.usphone) ? `/${cleanDictionaryText(ecWord.usphone)}/` : "";
    result.ukVoiceKey = cleanDictionaryText(ecWord.ukspeech);
    result.usVoiceKey = cleanDictionaryText(ecWord.usspeech);
    result.meanings = asArray<LooseRecord>(ecWord.trs).map((item) => ({
      partOfSpeech: cleanDictionaryText(item.pos),
      chinese: cleanDictionaryText(item.tran),
    })).filter((item) => item.partOfSpeech || item.chinese);
    result.forms = asArray<LooseRecord>(ecWord.wfs).map((item) => ({
      name: cleanDictionaryText(item.wf?.name),
      value: cleanDictionaryText(item.wf?.value),
    })).filter((item) => item.name && item.value);
  }
  result.exams = asArray<unknown>(data.ec?.exam_type).map(cleanDictionaryText).filter(Boolean);

  for (const group of asArray<LooseRecord>(data.ee?.word?.trs)) {
    for (const definition of asArray<LooseRecord>(group.tr)) {
      const examples = asArray<unknown>(definition.examples).map((example) => ({
        english: cleanDictionaryText(example), chinese: "", source: "WordNet", sourceUrl: "", voiceKey: "",
      })).filter((example) => example.english);
      const text = cleanDictionaryText(definition.tran);
      if (text) result.definitions.push({
        source: "WordNet",
        partOfSpeech: cleanDictionaryText(group.pos),
        definition: text,
        chinese: "",
        examples,
      });
    }
  }

  for (const collection of asArray<LooseRecord>(data.collins?.collins_entries)) {
    for (const entry of asArray<LooseRecord>(collection.entries?.entry)) {
      for (const definition of asArray<LooseRecord>(entry.tran_entry)) {
        const text = sanitizeDictionaryText(definition.tran);
        if (!text) continue;
        const chineseStart = text.search(/\p{Script=Han}/u);
        result.definitions.push({
          source: "Collins",
          partOfSpeech: cleanDictionaryText(definition.pos_entry?.pos),
          definition: cleanDictionaryText(chineseStart >= 0 ? text.slice(0, chineseStart) : text),
          chinese: cleanDictionaryText(chineseStart >= 0 ? text.slice(chineseStart) : ""),
          examples: asArray<LooseRecord>(definition.exam_sents?.sent).map((example) => ({
            english: cleanDictionaryText(example.eng_sent),
            chinese: cleanDictionaryText(example.chn_sent),
            source: "Collins",
            sourceUrl: "",
            voiceKey: "",
          })).filter((example) => example.english),
        });
      }
    }
  }

  result.etymology = asArray<LooseRecord>(data.etym?.etyms?.zh).map((item) => ({
    meaning: cleanDictionaryText(item.desc), analysis: cleanDictionaryText(item.value),
  })).filter((item) => item.meaning || item.analysis);

  for (const item of asArray<LooseRecord>(data.blng_sents_part?.["sentence-pair"])) {
    const example = {
      english: cleanDictionaryText(item["sentence-eng"] ?? item.sentence),
      chinese: cleanDictionaryText(item["sentence-translation"]),
      source: cleanDictionaryText(item.source),
      sourceUrl: typeof item.url === "string" && item.url.startsWith("http") ? item.url : "",
      voiceKey: cleanVoiceKey(item["sentence-speech"]),
    };
    if (example.english) result.examples.push(example);
  }
  for (const item of asArray<LooseRecord>(data.auth_sents_part?.sent)) {
    const example = {
      english: cleanDictionaryText(item.foreign),
      chinese: "",
      source: cleanDictionaryText(item.source),
      sourceUrl: typeof item.url === "string" && item.url.startsWith("http") ? item.url : "",
      voiceKey: cleanVoiceKey(item.speech),
    };
    if (example.english) result.examples.push(example);
  }

  result.phrases = asArray<LooseRecord>(data.phrs?.phrs).map((item) => ({
    phrase: cleanDictionaryText(item.headword), chinese: cleanDictionaryText(item.translation),
  })).filter((item) => item.phrase);
  result.synonyms = asArray<LooseRecord>(data.syno?.synos).map((item) => ({
    partOfSpeech: cleanDictionaryText(item.pos),
    chinese: cleanDictionaryText(item.tran),
    words: asArray<unknown>(item.ws).map(cleanDictionaryText).filter(Boolean),
  })).filter((item) => item.words.length > 0);
  result.comparisons = asArray<LooseRecord>(data.discriminate?.data).map((item) => ({
    headwords: asArray<unknown>(item.headwords).map(cleanDictionaryText).filter(Boolean),
    usages: asArray<LooseRecord>(item.usages).map((usage) => ({
      word: cleanDictionaryText(usage.headword), usage: cleanDictionaryText(usage.usage),
    })).filter((usage) => usage.word || usage.usage),
  })).filter((item) => item.headwords.length > 0 || item.usages.length > 0);
  result.webTranslations = asArray<LooseRecord>(data.web_trans?.["web-translation"]).map((item) => ({
    term: cleanDictionaryText(item.key),
    values: asArray<LooseRecord>(item.trans).map((translation) => cleanDictionaryText(translation.value)).filter(Boolean),
  })).filter((item) => item.term);
  result.encyclopedia = asArray<LooseRecord>(data.wikipedia_digest?.summarys).map((item) => cleanDictionaryText(item.summary)).filter(Boolean);
  result.encyclopediaUrl = typeof data.wikipedia_digest?.source?.url === "string" ? data.wikipedia_digest.source.url : "";
  result.templates = buildTemplates(result.word, result.definitions);

  const normalized = normalizeYoudaoData(result);
  return isUsefulYoudaoData(normalized) ? normalized : null;
}

export function parseYoudaoPage(html: string, word: string): YoudaoData | null {
  if (!html || typeof DOMParser === "undefined") return null;
  const documentNode = new DOMParser().parseFromString(html, "text/html");
  const result = emptyData(word);
  const phonetics = [...documentNode.querySelectorAll(".phonetic")].map((element) => cleanDictionaryText(element.textContent)).filter(Boolean);
  result.ukPhonetic = phonetics[0] ?? "";
  result.usPhonetic = phonetics[1] ?? phonetics[0] ?? "";
  result.ukVoiceKey = `${word}&type=1`;
  result.usVoiceKey = `${word}&type=2`;
  for (const item of documentNode.querySelectorAll(".word-exp")) {
    const partOfSpeech = cleanDictionaryText(item.querySelector(".pos")?.textContent);
    const chinese = cleanDictionaryText(item.querySelector(".trans")?.textContent ?? item.textContent);
    if (partOfSpeech || chinese) result.meanings.push({ partOfSpeech, chinese });
  }
  for (const item of documentNode.querySelectorAll(".word-wfs-cell")) {
    const name = cleanDictionaryText(item.querySelector(".grey,.wfs-name")?.textContent);
    const value = cleanDictionaryText(item.querySelector(".wordLine")?.textContent);
    if (name && value) result.forms.push({ name, value });
  }
  const normalized = normalizeYoudaoData(result);
  return isUsefulYoudaoData(normalized) ? normalized : null;
}

export function isUsefulYoudaoData(data: YoudaoData): boolean {
  return data.meanings.length > 0 || data.definitions.length > 0 || Boolean(data.ukPhonetic || data.usPhonetic);
}

export function cleanVoiceKey(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/we are pirates[^+]*\+/giu, "")
    .replace(/[\r\n]/gu, "")
    .trim()
    .slice(0, 1800);
}

export function youdaoWordVoiceUrl(word: string, kind: "uk" | "us", key = ""): string {
  const cleanedKey = cleanVoiceKey(key);
  if (cleanedKey) {
    const [audio = word, ...parameters] = cleanedKey.split("&");
    const tail = parameters.filter((part) => /^(?:type=[12]|le=[a-z]+)$/iu.test(part)).join("&");
    return `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(audio)}${tail ? `&${tail}` : ""}`;
  }
  return `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(word)}&type=${kind === "uk" ? "1" : "2"}`;
}

export function youdaoSentenceVoiceUrl(key: string): string {
  const cleaned = cleanVoiceKey(key);
  if (!cleaned || /^(?:https?:|\/\/)/iu.test(cleaned)) return "";
  return `https://dict.youdao.com/dictvoice?audio=${cleaned}`;
}

function markdownText(value: string): string {
  return cleanDictionaryText(value).replace(/\|/gu, "\\|").replace(/[\r\n]+/gu, " ").trim();
}

function yamlString(value: string): string {
  return `"${value.replace(/\\/gu, "\\\\").replace(/"/gu, '\\"')}"`;
}

function firstChineseMeaning(data: YoudaoData): string {
  const text = data.meanings.map((item) => item.chinese).find(Boolean) ?? "";
  return text.replace(/^[a-z]+\.\s*/iu, "").split(/[；;，,]/u)[0]?.trim() ?? "";
}

export function buildYoudaoWordMarkdown(data: YoudaoData, sourceUrl: string, audio: SavedAudio, date: string): string {
  data = normalizeYoudaoData(data);
  const word = safeEnglishWord(data.word);
  const chineseAnswer = data.meanings.map((item) => item.chinese).filter(Boolean).join("；") || "请填写准确中文释义。";
  const lines: string[] = [
    "---",
    "type: word",
    "aliases:",
    `  - ${yamlString(firstChineseMeaning(data) || word)}`,
    `word: ${yamlString(word)}`,
    `pos: ${yamlString(data.meanings.map((item) => item.partOfSpeech).filter(Boolean).join(" "))}`,
    `exam: ${yamlString(data.exams.join(" "))}`,
    "cefr:",
    "status: new",
    `created: ${date}`,
    `source: ${yamlString(sourceUrl)}`,
    "tags:",
    "  - english/vocabulary",
    "  - flashcards",
    "---",
    "",
    `# ${word}`,
    "",
    "## Pronunciation",
    "",
    "| 英音 | 美音 |",
    "| --- | --- |",
    `| ${markdownText(data.ukPhonetic) || "-"} | ${markdownText(data.usPhonetic) || "-"} |`,
    "",
  ];
  if (audio.uk) lines.push(`- 英音：![[${audio.uk}]]`);
  if (audio.us) lines.push(`- 美音：![[${audio.us}]]`);
  if (audio.uk || audio.us) lines.push("");

  if (data.meanings.length > 0) {
    lines.push("## Meanings", "", "| 词性 | 中文释义 |", "| --- | --- |");
    for (const item of data.meanings) lines.push(`| ${markdownText(item.partOfSpeech) || "-"} | ${markdownText(item.chinese)} |`);
    lines.push("");
  }
  if (data.forms.length > 0) {
    lines.push("## Forms", "", "| 形态 | 拼写 |", "| --- | --- |");
    for (const item of data.forms) lines.push(`| ${markdownText(item.name)} | ${markdownText(item.value)} |`);
    lines.push("");
  }
  if (data.etymology.length > 0) {
    lines.push("## Etymology", "");
    for (const item of data.etymology) lines.push(`- **${markdownText(item.meaning)}**${item.analysis ? `：${markdownText(item.analysis)}` : ""}`);
    lines.push("");
  }
  if (data.definitions.length > 0) {
    lines.push("## English definitions", "");
    for (const item of data.definitions.slice(0, 12)) {
      lines.push(`- ${item.partOfSpeech ? `*${markdownText(item.partOfSpeech)}* ` : ""}${markdownText(item.definition)}${item.chinese ? `　${markdownText(item.chinese)}` : ""}`);
      for (const example of item.examples.slice(0, 2)) {
        lines.push(`  - ${markdownText(example.english)}`);
        if (example.chinese) lines.push(`    - ${markdownText(example.chinese)}`);
      }
    }
    lines.push("");
  }
  if (data.examples.length > 0) {
    lines.push("## Examples", "");
    data.examples.slice(0, 8).forEach((example, index) => {
      lines.push(`> ${markdownText(example.english)}`);
      if (example.chinese) lines.push(`> ${markdownText(example.chinese)}`);
      const metadata: string[] = [];
      const audioPath = audio.examples[index];
      if (audioPath) metadata.push(`![[${audioPath}]]`);
      if (example.source) metadata.push(example.sourceUrl ? `[${markdownText(example.source)}](${example.sourceUrl})` : markdownText(example.source));
      if (example.translationProvider) metadata.push(`中文由 ${markdownText(example.translationProvider)} 自动翻译`);
      if (metadata.length > 0) lines.push(`> ${metadata.join("　")}`);
      lines.push(">");
    });
    lines.push("");
  }
  if (data.phrases.length > 0) {
    lines.push("## Phrases", "", "| 搭配 | 中文 |", "| --- | --- |");
    for (const item of data.phrases.slice(0, 15)) lines.push(`| ${markdownText(item.phrase)} | ${markdownText(item.chinese)} |`);
    lines.push("");
  }
  if (data.templates.length > 0) {
    lines.push("## Sentence patterns", "", ...data.templates.map((item) => `- ${markdownText(item)}`), "");
  }
  if (data.comparisons.length > 0) {
    lines.push("## Comparisons", "");
    for (const group of data.comparisons) {
      if (group.headwords.length > 0) lines.push(`**${group.headwords.map(markdownText).join(" / ")}**`, "");
      for (const usage of group.usages) lines.push(`- \`${markdownText(usage.word)}\`：${markdownText(usage.usage)}`);
      lines.push("");
    }
  }
  if (data.synonyms.length > 0) {
    lines.push("## Synonyms", "");
    for (const item of data.synonyms.slice(0, 8)) lines.push(`- ${item.partOfSpeech ? `*${markdownText(item.partOfSpeech)}* ` : ""}${markdownText(item.chinese)}：${item.words.map(markdownText).join(", ")}`);
    lines.push("");
  }
  if (data.webTranslations.length > 0) {
    lines.push("## Web translations", "");
    for (const item of data.webTranslations.slice(0, 5)) lines.push(`- **${markdownText(item.term)}**：${item.values.map(markdownText).join("；")}`);
    lines.push("");
  }
  lines.push(
    "## Recall cards",
    "",
    "```kn-quiz",
    "type: text",
    "question: 根据中文释义写出英文单词。",
    `answer: ${word}`,
    "case_sensitive: false",
    "ignore_characters: \"-’'\"",
    "```",
    "",
    `${word} 的中文含义是什么？`,
    "?",
    chineseAnswer,
    "",
  );
  return `${lines.join("\n").replace(/\n{3,}/gu, "\n\n").trimEnd()}\n`;
}
