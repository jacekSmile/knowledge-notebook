import test from "node:test";
import assert from "node:assert/strict";
import {
  buildYoudaoWordMarkdown,
  cleanDictionaryText,
  normalizeYoudaoData,
  parseYoudaoJson,
  safeEnglishWord,
  youdaoSentenceVoiceUrl,
  youdaoWordVoiceUrl,
} from "../build/test-entry.mjs";

const fixture = {
  ec: {
    exam_type: ["CET4"],
    word: {
      "return-phrase": "hello",
      ukphone: "həˈləʊ",
      usphone: "həˈloʊ",
      ukspeech: "hello&type=1",
      usspeech: "hello&type=2",
      trs: [{ pos: "int.", tran: "喂，你好；用于打招呼" }],
      wfs: [{ wf: { name: "复数", value: "hellos" } }],
    },
  },
  ee: { word: { trs: [{ pos: "interjection", tr: [{ tran: "an expression of greeting", examples: ["Hello, Paul."] }] }] } },
  blng_sents_part: {
    "sentence-pair": [{
      "sentence-eng": "Hello, this is John.",
      "sentence-translation": "你好，我是约翰。",
      "sentence-speech": "Hello%2C+this+is+John.&le=eng",
      source: "Oxford",
    }],
  },
  phrs: { phrs: [{ headword: "say hello", translation: "打招呼" }] },
};

test("normalizes Chinese and English dictionary typography", () => {
  assert.equal(
    cleanDictionaryText("v. 与...... 性 交 ; 破坏, 搞糟 ;  ( 表示气愤、 厌恶 ) 见鬼"),
    "v. 与……性交；破坏，搞糟；（表示气愤、厌恶）见鬼",
  );
  assert.equal(
    cleanDictionaryText("n. 性 交； （用于强调气愤） 混账 (the fuck) ; 性交对象"),
    "n. 性交；（用于强调气愤）混账（the fuck）；性交对象",
  );
  assert.equal(
    cleanDictionaryText("V-RECIP  To fuck someone means to have sex with them ."),
    "V-RECIP To fuck someone means to have sex with them.",
  );
  assert.equal(cleanDictionaryText("零\u200B宽  空格"), "零宽空格");
});

test("separates mixed Collins definitions before normalizing them", () => {
  const data = parseYoudaoJson({
    collins: {
      collins_entries: [{
        entries: {
          entry: [{
            tran_entry: [{
              pos_entry: { pos: "INTERJ" },
              tran: "Fuck is used to express anger or annoyance. 操 (  用以表达愤怒或厌烦 )",
            }],
          }],
        },
      }],
    },
  }, "fuck");
  assert.ok(data);
  assert.equal(data.definitions[0].definition, "Fuck is used to express anger or annoyance.");
  assert.equal(data.definitions[0].chinese, "操（用以表达愤怒或厌烦）");

  const chineseOnly = parseYoudaoJson({
    collins: { collins_entries: [{ entries: { entry: [{ tran_entry: [{ tran: "只 有 中 文" }] }] } }] },
  }, "example");
  assert.ok(chineseOnly);
  assert.equal(chineseOnly.definitions[0].definition, "");
  assert.equal(chineseOnly.definitions[0].chinese, "只有中文");
});

test("normalizes cached result data without changing URLs", () => {
  const data = normalizeYoudaoData({
    word: "Hello",
    ukPhonetic: " həˈləʊ ",
    usPhonetic: "",
    ukVoiceKey: "hello&type=1",
    usVoiceKey: "",
    meanings: [{ partOfSpeech: "int. ", chinese: "你 好 , 世 界 !" }],
    forms: [],
    exams: [],
    definitions: [],
    etymology: [],
    examples: [{
      english: "Hello, world.",
      chinese: "你 好 , 世 界 !",
      source: "",
      sourceUrl: "",
      voiceKey: "",
      translationProvider: " MyMemory ",
    }],
    phrases: [],
    synonyms: [],
    comparisons: [],
    webTranslations: [],
    templates: [],
    encyclopedia: [],
    encyclopediaUrl: "https://example.com/a b",
  });
  assert.equal(data.word, "hello");
  assert.equal(data.meanings[0].partOfSpeech, "int.");
  assert.equal(data.meanings[0].chinese, "你好，世界！");
  assert.equal(data.examples[0].chinese, "你好，世界！");
  assert.equal(data.examples[0].translationProvider, "MyMemory");
  assert.equal(data.encyclopediaUrl, "https://example.com/a b");
});

test("parses rich Youdao fields and strips injected contamination", () => {
  const data = parseYoudaoJson(fixture, "hello");
  assert.ok(data);
  assert.equal(data.word, "hello");
  assert.equal(data.ukPhonetic, "/həˈləʊ/");
  assert.equal(data.meanings[0].chinese, "喂，你好；用于打招呼");
  assert.equal(data.forms[0].value, "hellos");
  assert.equal(data.examples[0].chinese, "你好，我是约翰。");
  assert.equal(data.phrases[0].phrase, "say hello");
  assert.equal(cleanDictionaryText("A we are pirates, these data are stolen from youdao word"), "A word");
});

test("builds a word note without persistent audio until save supplies file paths", () => {
  const data = parseYoudaoJson(fixture, "hello");
  assert.ok(data);
  data.examples[0].translationProvider = "MyMemory";
  const transientOnly = buildYoudaoWordMarkdown(data, "https://www.youdao.com/result?word=hello&lang=en", { uk: "", us: "", examples: [] }, "2026-08-01");
  assert.doesNotMatch(transientOnly, /\.mp3|dictvoice/iu);
  const saved = buildYoudaoWordMarkdown(data, "https://www.youdao.com/result?word=hello&lang=en", {
    uk: "07 Attachments/Audio/hello.uk.mp3",
    us: "07 Attachments/Audio/hello.us.mp3",
    examples: ["07 Attachments/Audio/hello.sent1.mp3"],
  }, "2026-08-01");
  assert.match(saved, /!\[\[07 Attachments\/Audio\/hello\.uk\.mp3\]\]/u);
  assert.match(saved, /tags:\n  - english\/vocabulary\n  - flashcards/u);
  assert.match(saved, /type: text[\s\S]*answer: hello/u);
  assert.match(saved, /中文由 MyMemory 自动翻译/u);
});

test("constructs only constrained Youdao voice URLs", () => {
  assert.equal(safeEnglishWord("  Hello!  "), "hello");
  assert.equal(youdaoWordVoiceUrl("hello", "us", "hello&type=2"), "https://dict.youdao.com/dictvoice?audio=hello&type=2");
  assert.equal(youdaoSentenceVoiceUrl("https://evil.example/audio"), "");
  assert.equal(youdaoSentenceVoiceUrl("Hello%2C+John.&le=eng"), "https://dict.youdao.com/dictvoice?audio=Hello%2C+John.&le=eng");
});
