import test from "node:test";
import assert from "node:assert/strict";
import {
  buildYoudaoWordMarkdown,
  cleanDictionaryText,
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
});

test("constructs only constrained Youdao voice URLs", () => {
  assert.equal(safeEnglishWord("  Hello!  "), "hello");
  assert.equal(youdaoWordVoiceUrl("hello", "us", "hello&type=2"), "https://dict.youdao.com/dictvoice?audio=hello&type=2");
  assert.equal(youdaoSentenceVoiceUrl("https://evil.example/audio"), "");
  assert.equal(youdaoSentenceVoiceUrl("Hello%2C+John.&le=eng"), "https://dict.youdao.com/dictvoice?audio=Hello%2C+John.&le=eng");
});
