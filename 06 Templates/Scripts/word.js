/*
 * word.js — 单词卡自动生成
 * ===========================================================================
 * 输入一个英文单词，自动查回完整学习资料并生成整篇单词卡：
 *   音标（英/美）· 词性+中文释义 · 变形 · 词根词缀 · 英英释义
 *   真实双语例句 · 易混词辨析 · 常用搭配 · 同义词 · 考试标记
 * 并把英式 / 美式发音 mp3 下载到 07 Attachments/Audio/，用 ![[...]] 嵌入，
 * 点一下就能播放，之后离线也能听。
 *
 * 数据来源：有道词典公开接口 jsonapi_s。
 * 查词采用两级数据源自动降级（与命令行版 word-search 同一套逻辑）：
 *   1. jsonapi_s JSON 数据接口（字段最全，首选）
 *   2. www.youdao.com/result 词典页面解析（接口失效时的备用源）
 * 每个请求带浏览器请求头，失败自动重试（指数退避），
 * 全部失败才退回一张空白卡片骨架，绝不会让新建笔记这一步失败。
 *
 * 用法：Ctrl+Shift+N → 8 → 输入单词 → 回车
 * ===========================================================================
 */

const API = (w) =>
    `https://dict.youdao.com/jsonapi_s?doctype=json&jsonversion=4&q=${encodeURIComponent(w)}`;
const PAGE = (w) =>
    `https://www.youdao.com/result?word=${encodeURIComponent(w)}&lang=en`;
const VOICE = (key) => {
    const [word, ...rest] = String(key).split("&");
    const tail = rest.length ? `&${rest.join("&")}` : "";
    return `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(word)}${tail}`;
};
// 例句语音 key 本身已是编码后的形式（如 "%27Hello%2C+Paul...&le=eng"），直接拼接
const SENT_VOICE = (key) => `https://dict.youdao.com/dictvoice?audio=${key}`;

const AUDIO_DIR = "07 Attachments/Audio";
const TIMEOUT = 10000;
const RETRIES = 3;

const HEADERS = {
    "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
    Accept: "application/json,text/html;q=0.9,*/*;q=0.8",
    "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
    Referer: "https://www.youdao.com/",
};

// ── 工具 ────────────────────────────────────────────────────────────────────

function notify(msg, ms) {
    try {
        const N = (typeof Notice !== "undefined") ? Notice
            : (typeof window !== "undefined" && window.Notice) ? window.Notice : null;
        if (N) new N(msg, ms || 4000);
    } catch (e) { /* 忽略 */ }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const strip = (s) => typeof s === "string"
    ? s.replace(/<[^>]+>/g, "")
        .replace(/we are pirates,?\s*these data are stolen from youdao\s*/gi, "")
        .replace(/\s+/g, " ").trim() : "";
const arr = (x) => (!x ? [] : Array.isArray(x) ? x : [x]);
const esc = (s) => String(s || "").replace(/\|/g, "\\|").replace(/\n/g, " ");

let _obsidianMod;
function obsidianModule() {
    if (_obsidianMod !== undefined) return _obsidianMod;
    // 1) 裸 require —— Obsidian 桌面端（Electron）脚本上下文里最可靠的方式
    try {
        if (typeof require !== "undefined") {
            _obsidianMod = require("obsidian");
            if (_obsidianMod && _obsidianMod.requestUrl) return _obsidianMod;
        }
    } catch (e) { /* 继续尝试下一种 */ }
    // 2) window.require —— 部分插件沙箱
    try {
        if (typeof window !== "undefined" && window.require) {
            _obsidianMod = window.require("obsidian");
            if (_obsidianMod && _obsidianMod.requestUrl) return _obsidianMod;
        }
    } catch (e) { /* 继续 */ }
    // 3) globalThis.require
    try {
        if (typeof globalThis !== "undefined" && globalThis.require) {
            _obsidianMod = globalThis.require("obsidian");
            if (_obsidianMod && _obsidianMod.requestUrl) return _obsidianMod;
        }
    } catch (e) { /* 继续 */ }
    _obsidianMod = null;
    return null;
}

/**
 * 带重试的请求封装：
 * 优先走 Obsidian requestUrl（桌面端绕过 CORS），失败退回 fetch。
 * 返回 { status, text, json, arrayBuffer } 或 null。
 * log(msg) 可选：传入后每一步都记录诊断信息，失败时可复制排查。
 */
async function request(url, { binary = false, retries = RETRIES } = {}, log) {
    const tag = binary ? "audio" : "data";
    const shortUrl = url.length > 90 ? url.slice(0, 90) + "…" : url;
    const mod = obsidianModule();
    log?.(`[env] obsidian 模块: ${mod ? "可用" : "不可用"}, requestUrl: ${mod && mod.requestUrl ? "可用" : "不可用"}`);
    // 桌面端（Electron，有 node:https）跳过 fetch —— 它必撞 CORS，只会刷错误日志
    const canNode = typeof require !== "undefined";
    // 音频类请求：服务端 500/404 是确定性结果，重试无意义
    const maxAttempts = binary ? Math.min(retries, 1) : retries;

    for (let attempt = 0; attempt <= maxAttempts; attempt++) {
        if (attempt > 0) {
            const wait = Math.min(800 * 2 ** attempt, 6000) + Math.random() * 500;
            log?.(`[${tag}] 第 ${attempt} 次重试，等待 ${Math.round(wait)}ms`);
            await sleep(wait);
        }
        // 1) Obsidian requestUrl
        if (mod && mod.requestUrl) {
            try {
                const r = await mod.requestUrl({
                    url, method: "GET", headers: HEADERS, throw: false,
                });
                log?.(`[${tag}] requestUrl ${shortUrl} -> HTTP ${r.status}`);
                if (r.status >= 200 && r.status < 300) {
                    if (binary) {
                        const len = r.arrayBuffer ? r.arrayBuffer.byteLength : 0;
                        log?.(`[${tag}] 二进制大小: ${len} 字节`);
                        if (len > 0) return { arrayBuffer: r.arrayBuffer };
                        log?.(`[${tag}] 二进制为空`);
                    } else {
                        let json;
                        try { json = r.json !== undefined ? r.json : JSON.parse(r.text); }
                        catch (e) { json = undefined; log?.(`[${tag}] JSON 解析失败: ${e.message}`); }
                        log?.(`[${tag}] 文本长度: ${(r.text || "").length}, json: ${json ? "OK" : "无"}`);
                        return { text: r.text, json };
                    }
                } else if (binary && (r.status === 404 || r.status === 500)) {
                    return null;   // 句音不存在，直接放弃
                }
            } catch (e) {
                log?.(`[${tag}] requestUrl 异常: ${e && e.message}`);
            }
        }
        // 2) Node https（桌面端 Electron 自带，同样不受 CORS 限制）
        if (canNode) {
            try {
                const https = require("https");
                const result = await new Promise((resolve, reject) => {
                    const req = https.get(url, { headers: HEADERS, timeout: TIMEOUT }, (res) => {
                        const chunks = [];
                        res.on("data", (c) => chunks.push(c));
                        res.on("end", () => {
                            const buf = Buffer.concat(chunks);
                            resolve({ status: res.statusCode, buf });
                        });
                    });
                    req.on("timeout", () => req.destroy(new Error("timeout")));
                    req.on("error", reject);
                });
                log?.(`[${tag}] node:https ${shortUrl} -> HTTP ${result.status}`);
                if (result.status >= 200 && result.status < 300) {
                    if (binary) {
                        return { arrayBuffer: result.buf.buffer.slice(result.buf.byteOffset, result.buf.byteOffset + result.buf.byteLength) };
                    }
                    const text = result.buf.toString("utf8");
                    let json;
                    try { json = JSON.parse(text); } catch (e) { json = undefined; log?.(`[${tag}] JSON 解析失败: ${e.message}`); }
                    log?.(`[${tag}] 文本长度: ${text.length}, json: ${json ? "OK" : "无"}`);
                    return { text, json };
                } else if (binary && (result.status === 404 || result.status === 500)) {
                    return null;
                }
            } catch (e) {
                log?.(`[${tag}] node:https 异常: ${e && e.message}`);
            }
        }
        // 3) 裸 fetch（仅移动端；桌面端必撞 CORS，跳过）
        if (canNode) continue;
        try {
            const ctl = new AbortController();
            const timer = setTimeout(() => ctl.abort(), TIMEOUT);
            try {
                const r = await fetch(url, { signal: ctl.signal, headers: HEADERS });
                log?.(`[${tag}] fetch ${shortUrl} -> HTTP ${r.status}`);
                if (!r.ok) continue;
                if (binary) return { arrayBuffer: await r.arrayBuffer() };
                const text = await r.text();
                let json;
                try { json = JSON.parse(text); } catch (e) { json = undefined; log?.(`[${tag}] JSON 解析失败: ${e.message}`); }
                log?.(`[${tag}] 文本长度: ${text.length}, json: ${json ? "OK" : "无"}`);
                return { text, json };
            } finally { clearTimeout(timer); }
        } catch (e) {
            log?.(`[${tag}] fetch 异常: ${e && e.message}${e && e.name === "AbortError" ? "（超时）" : ""}`);
        }
    }
    log?.(`[${tag}] 请求失败: ${shortUrl}`);
    return null;
}

/** 下载音频到 vault，成功返回路径，失败返回空串 */
async function saveBinary(app, url, path, log, tag) {
    try {
        if (app.vault.getAbstractFileByPath(path)) {
            log?.(`[${tag}] 已存在 ${path}`);
            return path;
        }
        const res = await request(url, { binary: true }, log);
        if (!res || !res.arrayBuffer || res.arrayBuffer.byteLength < 512) {
            log?.(`[${tag}] 下载结果无效（${res ? res.arrayBuffer.byteLength + " 字节" : "无响应"}）`);
            return "";
        }
        if (!app.vault.getAbstractFileByPath(AUDIO_DIR)) {
            try { await app.vault.createFolder(AUDIO_DIR); } catch (e) { /* 已存在 */ }
        }
        await app.vault.createBinary(path, res.arrayBuffer);
        log?.(`[${tag}] 已保存 ${path}`);
        return path;
    } catch (e) {
        log?.(`[${tag}] 保存异常: ${e && e.message}`);
        return "";
    }
}

/** 下载单词发音（英/美） */
async function saveAudio(app, word, key, kind, log) {
    const safe = String(word).replace(/[\\/:*?"<>|]/g, "_");
    return saveBinary(app, VOICE(key || `${word}&type=${kind === "uk" ? 1 : 2}`),
        `${AUDIO_DIR}/${safe}.${kind}.mp3`, log, `audio ${kind}`);
}

/** 下载例句发音，文件名按例句序号 */
async function saveSentAudio(app, word, speechKey, idx, log) {
    if (!speechKey) return "";
    const safe = String(word).replace(/[\\/:*?"<>|]/g, "_");
    return saveBinary(app, SENT_VOICE(speechKey),
        `${AUDIO_DIR}/${safe}.sent${idx}.mp3`, log, `sent ${idx}`);
}

// ── 数据源 1：jsonapi_s JSON 接口 ───────────────────────────────────────────

function parse(data) {
    const w = Array.isArray(data?.ec?.word) ? data.ec.word[0] : data?.ec?.word;

    const basic = w ? {
        word: w["return-phrase"] || "",
        uk: w.ukphone ? `/${w.ukphone}/` : "",
        us: w.usphone ? `/${w.usphone}/` : "",
        ukKey: w.ukspeech || "",
        usKey: w.usspeech || "",
        pos: arr(w.trs).map((t) => ({ pos: t.pos || "", zh: strip(t.tran) })),
        forms: arr(w.wfs).map((f) => ({ name: f.wf?.name || "", value: f.wf?.value || "" })),
        exam: arr(data?.ec?.exam_type),
    } : null;

    const english = [];
    for (const g of arr(data?.ee?.word?.trs)) {
        for (const tr of arr(g.tr)) {
            english.push({
                src: "WordNet", pos: g.pos || "", def: strip(tr.tran),
                examples: arr(tr.examples).map((s) => ({ en: strip(s), zh: "" })),
            });
        }
    }
    for (const entry of arr(data?.collins?.collins_entries?.[0]?.entries?.entry)) {
        for (const te of arr(entry.tran_entry)) {
            const tran = strip(te.tran);
            if (!tran) continue;
            const m = tran.match(/^(.*?)([一-鿿][一-鿿，；、（）()]*)$/);
            english.push({
                src: "Collins",
                pos: te.pos_entry?.pos || "",
                def: (m ? m[1] : tran).trim(),
                zh: m ? m[2] : "",
                examples: arr(te.exam_sents?.sent).map((s) => ({
                    en: strip(s.eng_sent), zh: strip(s.chn_sent),
                })),
            });
        }
    }

    const etym = arr(data?.etym?.etyms?.zh).map((e) => ({
        meaning: strip(e.desc), analysis: strip(e.value),
    }));

    const sentences = [];
    for (const s of arr(data?.blng_sents_part?.["sentence-pair"])) {
        sentences.push({
            en: strip(s["sentence-eng"] || s.sentence),
            zh: strip(s["sentence-translation"]),
            src: strip(s.source),
            url: s.url && String(s.url).startsWith("http") ? s.url : "",
            speechKey: s["sentence-speech"] || "",
        });
    }
    for (const s of arr(data?.auth_sents_part?.sent)) {
        const en = strip(s.foreign);
        // speech key 可能被注入污染文本，且含空格等非法字符，需清洗
        const speechKey = s.speech
            ? `${String(s.speech).replace(/we are pirates[^+]*\+/gi, "").replace(/\s+/g, "+")}&type=2`
            : "";
        if (en) sentences.push({
            en, zh: "",
            src: strip(s.source),
            url: s.url && String(s.url).startsWith("http") ? s.url : "",
            speechKey,
        });
    }

    const discriminate = arr(data?.discriminate?.data).map((g) => ({
        headwords: arr(g.headwords),
        usages: arr(g.usages).map((u) => ({ word: u.headword || "", usage: strip(u.usage) })),
    }));

    const phrases = arr(data?.phrs?.phrs).map((p) => ({
        phrase: strip(p.headword), zh: strip(p.translation),
    }));

    const synonyms = arr(data?.syno?.synos).map((s) => ({
        pos: s.pos || "", zh: strip(s.tran), words: arr(s.ws),
    }));

    const webTrans = arr(data?.web_trans?.["web-translation"]).map((t) => ({
        key: strip(t.key),
        values: arr(t.trans).map((x) => strip(x.value)).filter(Boolean),
    })).filter((t) => t.key);

    const wiki = arr(data?.wikipedia_digest?.summarys)
        .map((s) => strip(s.summary)).filter(Boolean);
    const wikiSource = data?.wikipedia_digest?.source?.url || "";

    const templates = buildTemplates(w?.["return-phrase"] || data?.input || "", english);

    return { basic, english, etym, sentences, discriminate, phrases, synonyms, templates, webTrans, wiki, wikiSource };
}

/** 从英英释义的例句归纳造句模板：把目标词（含变形）替换为 ~ */
function buildTemplates(word, english) {
    const w = String(word || "").toLowerCase();
    if (!w) return [];
    const re = new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?:s|es|ed|ing|d)?\\b`, "gi");
    const set = new Set();
    for (const def of english) {
        for (const ex of def.examples || []) {
            const sent = typeof ex === "string" ? ex : ex.en;
            if (typeof sent === "string" && re.test(sent)) {
                set.add(sent.replace(re, "~"));
            }
        }
    }
    return [...set].slice(0, 10);
}

// ── 数据源 2：词典页面解析（DOMParser，备用源） ─────────────────────────────

function parsePage(html, word) {
    if (!html || typeof DOMParser === "undefined") return null;
    let doc;
    try {
        doc = new DOMParser().parseFromString(html, "text/html");
    } catch (e) { return null; }

    const phonetics = [];
    doc.querySelectorAll(".ec .phonetic, .simple .phonetic, .phonetic").forEach((el) => {
        const t = el.textContent.trim();
        if (t && !phonetics.includes(t)) phonetics.push(t);
    });

    const pos = [];
    doc.querySelectorAll(".ec .word-exp, .simple .word-exp").forEach((el) => {
        const p = el.querySelector(".pos")?.textContent.trim() || "";
        const zh = el.querySelector(".trans")?.textContent.trim() || "";
        if (p || zh) pos.push({ pos: p, zh });
    });

    const forms = [];
    doc.querySelectorAll(".word-wfs-cell").forEach((el) => {
        const name = el.querySelector(".grey, .wfs-name")?.textContent.trim() || "";
        const value = el.querySelector(".wordLine")?.textContent.trim() || "";
        if (name && value) forms.push({ name, value });
    });

    const sentences = [];
    doc.querySelectorAll(".blng_sents_part li").forEach((el) => {
        const en = el.querySelector(".sen-eng, p")?.textContent.trim() || "";
        const zh = el.querySelector(".sen-ch, .secondary")?.textContent.trim() || "";
        if (en) sentences.push({ en, zh });
    });

    const phrases = [];
    doc.querySelectorAll(".phrs .wordGroup, .phrs li").forEach((el) => {
        const phrase = el.querySelector(".search-js, .title")?.textContent.trim() || "";
        const zh = el.querySelector(".contentTitle, .trans")?.textContent.trim() || "";
        if (phrase) phrases.push({ phrase, zh });
    });

    if (!pos.length && !phonetics.length) return null;

    return {
        basic: {
            word,
            uk: phonetics[0] || "",
            us: phonetics[1] || phonetics[0] || "",
            ukKey: `${word}&type=1`,
            usKey: `${word}&type=2`,
            pos, forms, exam: [],
        },
        english: [], etym: [], sentences,
        discriminate: [], phrases, synonyms: [], templates: [],
        webTrans: [], wiki: [], wikiSource: "",
    };
}

/** 两级查词：JSON 接口 → 页面解析，返回统一结构或 null */
async function lookup(word, log) {
    const r = await request(API(word), {}, log);
    if (r && r.json && typeof r.json === "object" && (r.json.ec || r.json.simple)) {
        const d = parse(r.json);
        if (d.basic || d.english.length) {
            log?.(`[lookup] jsonapi_s 命中（basic: ${d.basic ? "有" : "无"}, 英英: ${d.english.length} 条）`);
            return { d, source: "jsonapi" };
        }
        log?.(`[lookup] jsonapi_s 返回了 JSON 但无有效词条（顶层键: ${Object.keys(r.json).slice(0, 10).join(",")}）`);
    } else {
        log?.(`[lookup] jsonapi_s 未拿到有效 JSON（r: ${r ? "有响应但 json 无效" : "null"}）`);
    }
    const p = await request(PAGE(word), {}, log);
    if (p && p.text) {
        const d = parsePage(p.text, word);
        if (d) {
            log?.(`[lookup] 页面解析命中（词性: ${d.basic.pos.length} 条）`);
            return { d, source: "page" };
        }
        log?.(`[lookup] 页面拿到了（${p.text.length} 字符）但解析不出词条，页面片段: ${p.text.slice(0, 200).replace(/\n/g, " ")}`);
    } else {
        log?.(`[lookup] 页面请求也失败`);
    }
    return null;
}

// ── 生成 Markdown ───────────────────────────────────────────────────────────

function skeleton(word, reason, diagLines) {
    const diag = (diagLines && diagLines.length)
        ? `\n\n> [!bug]- 诊断信息（已尝试复制到剪贴板，可直接粘贴反馈）\n${diagLines.map((l) => "> " + l).join("\n")}`
        : "";
    return `---
type: word
aliases: []
word: ${word}
pos:
cefr:
status: new
created: ${new Date().toISOString().slice(0, 10)}
reviewed:
review_interval: 1
confidence: 1
tags:
  - english/vocabulary
---

> [!warning] 自动查询没有成功${reason ? "（" + reason + "）" : ""}
> 下面是空白骨架，手动补齐即可。想重试：Ctrl+Shift+W 菜单里选「重新抓取本词」。${diag}

## 发音

- 英音：
- 美音：

## 词性与释义

| 词性 | 中文释义 |
| --- | --- |
|  |  |

## 英英释义

>

## 真实例句

>

## 易混词辨析

| 词 | 差别 |
| --- | --- |
|  |  |

## 常用搭配

| 搭配 | 中文 |
| --- | --- |
|  |  |

## 造句模板

-
`;
}

function build(word, d, audio, today) {
    const b = d.basic || {};
    const L = [];

    const aliases = [];
    if (b.pos && b.pos.length) {
        const first = b.pos[0].zh.replace(/^[a-z]+\.\s*/i, "").split(/[；;，,]/)[0].trim();
        if (first) aliases.push(first);
    }

    L.push("---");
    L.push("type: word");
    L.push(`aliases: [${aliases.map((a) => `"${a}"`).join(", ")}]`);
    L.push(`word: ${b.word || word}`);
    L.push(`pos: ${b.pos && b.pos.length ? b.pos.map((p) => p.pos).filter(Boolean).join(" ") : ""}`);
    L.push(`exam: ${b.exam && b.exam.length ? b.exam.join(" ") : ""}`);
    L.push("cefr:");
    L.push("status: new");
    L.push(`created: ${today}`);
    L.push(`reviewed:`);
    L.push("review_interval: 1");
    L.push("confidence: 1");
    L.push("source: 有道词典");
    L.push("tags:");
    L.push("  - english/vocabulary");
    L.push("---");
    L.push("");

    // 发音
    L.push("## 发音");
    L.push("");
    if (b.uk || b.us) {
        L.push(`| 英音 | 美音 |`);
        L.push(`| --- | --- |`);
        L.push(`| ${b.uk || "-"} | ${b.us || "-"} |`);
        L.push("");
    }
    if (audio.uk || audio.us) {
        if (audio.uk) L.push(`英音　![[${audio.uk}]]`);
        if (audio.us) L.push(`美音　![[${audio.us}]]`);
    } else {
        L.push(`<audio controls preload="none" src="${VOICE(b.ukKey || word + "&type=1")}"></audio> 英音`);
        L.push(`<audio controls preload="none" src="${VOICE(b.usKey || word + "&type=2")}"></audio> 美音`);
    }
    L.push("");
    if (b.exam && b.exam.length) {
        L.push(`**考试**　${b.exam.map((e) => `\`${e}\``).join("　")}`);
        L.push("");
    }

    // 词性与中文释义
    if (b.pos && b.pos.length) {
        L.push("## 词性与释义");
        L.push("");
        L.push("| 词性 | 中文释义 |");
        L.push("| --- | --- |");
        b.pos.forEach((p) => L.push(`| ${esc(p.pos) || "-"} | ${esc(p.zh)} |`));
        L.push("");
    }

    // 变形
    if (b.forms && b.forms.length) {
        L.push("## 变形");
        L.push("");
        L.push("| 形态 | 拼写 |");
        L.push("| --- | --- |");
        b.forms.forEach((f) => L.push(`| ${esc(f.name)} | ${esc(f.value)} |`));
        L.push("");
    }

    // 词根词缀
    if (d.etym && d.etym.length) {
        L.push("## 词根词缀");
        L.push("");
        d.etym.forEach((e) => {
            if (e.meaning) L.push(`- **${esc(e.meaning)}**`);
            if (e.analysis) L.push(`  ${esc(e.analysis)}`);
        });
        L.push("");
    }

    // 英英释义
    if (d.english && d.english.length) {
        L.push("## 英英释义");
        L.push("");
        d.english.slice(0, 10).forEach((e) => {
            const pos = e.pos ? `*${e.pos}* ` : "";
            L.push(`- ${pos}${esc(e.def)}${e.zh ? "　" + esc(e.zh) : ""}`);
            (e.examples || []).slice(0, 2).forEach((x) => {
                if (x.en) L.push(`    - ${esc(x.en)}`);
                if (x.zh) L.push(`      ${esc(x.zh)}`);
            });
        });
        L.push("");
    }

    // 网络释义
    if (d.webTrans && d.webTrans.length) {
        L.push("## 网络释义");
        L.push("");
        d.webTrans.slice(0, 5).forEach((t) => {
            L.push(`- **${esc(t.key)}**${t.values.length ? "　" + esc(t.values.join("；")) : ""}`);
        });
        L.push("");
    }

    // 例句（带句子音频和出处）
    if (d.sentences && d.sentences.length) {
        L.push("## 真实例句");
        L.push("");
        d.sentences.slice(0, 8).forEach((s, i) => {
            const audioFile = (audio.sents || [])[i];
            L.push(`> ${esc(s.en)}`);
            if (s.zh) L.push(`> ${esc(s.zh)}`);
            const meta = [];
            if (audioFile) meta.push(`![[${audioFile}]]`);
            if (s.src) meta.push(s.url ? `[${s.src}](${s.url})` : s.src);
            if (meta.length) L.push(`> ${meta.join("　")}`);
            L.push(">");
        });
        L.push("");
    }

    // 搭配
    if (d.phrases && d.phrases.length) {
        L.push("## 常用搭配");
        L.push("");
        L.push("| 搭配 | 中文 |");
        L.push("| --- | --- |");
        d.phrases.slice(0, 15).forEach((p) => L.push(`| ${esc(p.phrase)} | ${esc(p.zh)} |`));
        L.push("");
    }

    // 造句模板
    if (d.templates && d.templates.length) {
        L.push("## 造句模板");
        L.push("");
        d.templates.forEach((t) => L.push(`- ${esc(t)}`));
        L.push("");
    }

    // 易混词
    if (d.discriminate && d.discriminate.length) {
        L.push("## 易混词辨析");
        L.push("");
        d.discriminate.forEach((g) => {
            if (g.headwords.length) L.push(`**${g.headwords.join(" / ")}**`);
            L.push("");
            g.usages.forEach((u) => L.push(`- \`${esc(u.word)}\`　${esc(u.usage)}`));
            L.push("");
        });
    }

    // 同义词
    if (d.synonyms && d.synonyms.length) {
        L.push("## 同义词");
        L.push("");
        d.synonyms.slice(0, 8).forEach((s) => {
            L.push(`- ${s.pos ? "*" + s.pos + "* " : ""}${esc(s.zh)}：${s.words.join(", ")}`);
        });
        L.push("");
    }

    // 百科
    if (d.wiki && d.wiki.length) {
        L.push("## 百科");
        L.push("");
        d.wiki.slice(0, 2).forEach((w) => {
            L.push(`> ${esc(w)}`);
            L.push(">");
        });
        if (d.wikiSource) L.push(`> 来源：[Wikipedia](${d.wikiSource})`);
        L.push("");
    }

    return L.join("\n");
}

// ── 对外接口 ────────────────────────────────────────────────────────────────

/** 把诊断日志复制到剪贴板，方便粘贴反馈 */
async function copyDiag(word, reason, lines) {
    const text = [`word.js 诊断报告`, `单词: ${word}`, `原因: ${reason}`,
        `时间: ${new Date().toISOString()}`, ``, ...lines].join("\n");
    try {
        if (typeof navigator !== "undefined" && navigator.clipboard) {
            await navigator.clipboard.writeText(text);
            notify("诊断信息已复制到剪贴板，可直接粘贴");
        }
    } catch (e) { /* 剪贴板不可用时诊断仍在笔记里 */ }
}

/** 生成整篇单词卡内容（模板里 tR += 这个返回值） */
async function note(tp) {
    const app = tp.app || window.app;
    const today = (tp.date && tp.date.now)
        ? tp.date.now("YYYY-MM-DD") : new Date().toISOString().slice(0, 10);
    const diag = [];
    const log = (m) => diag.push(m);
    let word = "";
    try {
        // 首字母大写：apple -> Apple，take off -> Take off，BANANA -> Banana
        const raw = String(tp.file.title || "").trim();
        const lower = raw.toLowerCase();
        word = lower ? lower[0].toUpperCase() + lower.slice(1) : "";
        log(`[env] 标题原文: "${raw}", 查询词: "${word}"`);
        log(`[env] UA: ${typeof navigator !== "undefined" ? navigator.userAgent : "无"}`);
        log(`[env] DOMParser: ${typeof DOMParser !== "undefined" ? "可用" : "不可用"}, fetch: ${typeof fetch !== "undefined" ? "可用" : "不可用"}`);
        if (!word) return skeleton("", "标题为空", diag);

        const hit = await lookup(word, log);
        if (!hit) {
            notify(`「${word}」查询失败，已生成空白卡片`);
            await copyDiag(word, "所有数据源都没有响应", diag);
            return skeleton(word, "所有数据源都没有响应", diag);
        }
        const { d, source } = hit;
        if (d.basic) d.basic.word = word;   // 全文统一用大写后的查询词

        const audio = { uk: "", us: "", sents: [] };
        audio.uk = await saveAudio(app, word, d.basic?.ukKey, "uk", log);
        audio.us = await saveAudio(app, word, d.basic?.usKey, "us", log);
        // 例句音频：只下前 8 条（与展示数量一致）
        const shown = (d.sentences || []).slice(0, 8);
        for (let i = 0; i < shown.length; i++) {
            audio.sents.push(await saveSentAudio(app, word, shown[i].speechKey, i + 1, log));
        }

        const parts = [];
        if (d.basic?.pos?.length) parts.push("释义");
        if (d.english.length) parts.push("英英");
        if (d.sentences.length) parts.push("例句");
        if (d.phrases.length) parts.push("搭配");
        if (audio.uk || audio.us) parts.push("发音");
        notify(`「${word}」已生成：${parts.join(" / ") || "基础信息"}（${source === "page" ? "页面源" : "接口源"}）`);

        return build(word, d, audio, today);
    } catch (e) {
        log(`[fatal] 脚本异常: ${e && e.message}\n${e && e.stack ? String(e.stack).split("\n").slice(0, 5).join("\n") : ""}`);
        notify("单词卡生成异常：" + (e && e.message));
        await copyDiag(word, "脚本异常: " + (e && e.message), diag);
        return skeleton(word, "脚本异常", diag);
    }
}

/** 给已存在的单词卡重新抓取（整篇覆盖，会先确认） */
async function refetch(tp) {
    try {
        const app = tp.app || window.app;
        const ae = app.workspace.activeEditor;
        const editor = ae && ae.editor;
        if (!editor) { notify("没有打开的笔记"); return ""; }

        const ok = await tp.system.prompt(
            "重新抓取会覆盖整篇内容，确认请输入 yes", "", false, false);
        if (String(ok).trim().toLowerCase() !== "yes") { notify("已取消"); return ""; }

        const content = await note(tp);
        editor.setValue(content);
        editor.setCursor({ line: 0, ch: 0 });
        return "";
    } catch (e) {
        notify("重新抓取失败：" + (e && e.message));
        return "";
    }
}

module.exports = { note, refetch };
