/*
 * translate.js — Obsidian 通用翻译工具
 * ===========================================================================
 * 一个脚本，六个功能。全部通过 Templater 用户脚本实现，不需要额外插件。
 *
 *   tp.user.translate.auto(tp)       选中 → 智能互译并替换（含中文→英文，否则→中文）
 *   tp.user.translate.peek(tp)       选中 → 弹窗显示译文；Esc 不改，Enter 才替换
 *   tp.user.translate.menu(tp)       弹出菜单，选一种模式
 *   tp.user.translate.toEN(tp)       选中 → 译成英文并替换
 *   tp.user.translate.toZH(tp)       选中 → 译成中文并替换（源语言自动识别）
 *   tp.user.translate.bilingual(tp)  选中 → 保留原文，下方追加译文（双语对照）
 *   tp.user.translate.title(tp)      把当前笔记标题译成英文并重命名
 *
 * 设计约定
 * --------
 * · 有选中内容时，函数**返回**要替换进去的文本，由 Templater 完成替换；
 * · 没有选中内容时，函数自己改当前行，然后返回空串；
 * · 任何一步失败都原样返回，绝不吞掉或破坏你的文字。
 *
 * 配置见同目录 translate.config.json。
 * ===========================================================================
 */

const DEFAULTS = {
    enabled: true,
    provider: "deeplx",                     // "deeplx" | "deepl" | "off"
    endpoint: "http://127.0.0.1:1188/translate",
    apiKey: "",
    sourceLang: "ZH",                       // 标题翻译用
    targetLang: "EN",
    autoSourceLang: "auto",                 // 正文翻译：自动识别源语言
    timeoutMs: 6000,
    titleCase: true,
    maxLength: 60,
    keepOriginalAsAlias: true,
    bilingualFormat: "{original}\n\n> [!quote] 译文\n> {translated}",
};

const CONFIG_PATH = "06 Templates/Scripts/translate.config.json";
const CJK = /[぀-ヿ㐀-䶿一-鿿豈-﫿ｦ-ﾟ가-힯]/;

const SMALL = new Set(["a", "an", "and", "as", "at", "but", "by", "for", "from", "in",
    "into", "nor", "of", "on", "onto", "or", "over", "per", "the", "to", "up", "via",
    "vs", "with", "within", "without"]);
const KEEP = new Map([
    ["api", "API"], ["cpu", "CPU"], ["gpu", "GPU"], ["css", "CSS"], ["html", "HTML"],
    ["http", "HTTP"], ["https", "HTTPS"], ["json", "JSON"], ["yaml", "YAML"],
    ["sql", "SQL"], ["url", "URL"], ["ui", "UI"], ["ux", "UX"], ["io", "IO"],
    ["os", "OS"], ["ai", "AI"], ["ml", "ML"], ["llm", "LLM"], ["tcp", "TCP"],
    ["udp", "UDP"], ["dns", "DNS"], ["ssh", "SSH"], ["crdt", "CRDT"], ["rag", "RAG"],
    ["ci", "CI"], ["cd", "CD"], ["orm", "ORM"], ["crud", "CRUD"], ["jwt", "JWT"],
]);

// ── 基础设施 ───────────────────────────────────────────────────────────────

function notify(msg, ms) {
    try {
        const N = (typeof Notice !== "undefined") ? Notice
            : (typeof window !== "undefined" && window.Notice) ? window.Notice : null;
        if (N) new N(msg, ms || 4000);
    } catch (e) { /* 通知失败无所谓 */ }
}

async function readConfig(app) {
    const cfg = { ...DEFAULTS };
    try {
        Object.assign(cfg, JSON.parse(await app.vault.adapter.read(CONFIG_PATH)));
    } catch (e) { /* 用默认值 */ }
    return cfg;
}

async function postJson(url, body, headers, timeoutMs) {
    // 桌面端：Obsidian 的 requestUrl，不受 CORS 限制
    try {
        const mod = (typeof window !== "undefined" && window.require)
            ? window.require("obsidian") : null;
        if (mod && mod.requestUrl) {
            const res = await mod.requestUrl({
                url, method: "POST", contentType: "application/json",
                headers, body: JSON.stringify(body), throw: false,
            });
            if (res.status >= 200 && res.status < 300) {
                return res.json !== undefined ? res.json : JSON.parse(res.text);
            }
            return null;
        }
    } catch (e) { /* 落到 fetch */ }

    // 移动端：fetch（服务端需允许跨域）
    try {
        const ctl = new AbortController();
        const timer = setTimeout(() => ctl.abort(), timeoutMs);
        try {
            const res = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json", ...headers },
                body: JSON.stringify(body),
                signal: ctl.signal,
            });
            if (!res.ok) return null;
            return await res.json();
        } finally { clearTimeout(timer); }
    } catch (e) { return null; }
}

async function callApi(text, from, to, cfg) {
    if (!cfg.enabled || cfg.provider === "off" || !cfg.endpoint) return "";
    if (!text || !text.trim()) return "";

    if (cfg.provider === "deepl") {
        const d = await postJson(cfg.endpoint,
            { text: [text], source_lang: from === "auto" ? undefined : from, target_lang: to },
            cfg.apiKey ? { Authorization: `DeepL-Auth-Key ${cfg.apiKey}` } : {},
            cfg.timeoutMs);
        return d?.translations?.[0]?.text || "";
    }

    const d = await postJson(cfg.endpoint,
        { text, source_lang: from, target_lang: to },
        cfg.apiKey ? { Authorization: `Bearer ${cfg.apiKey}` } : {},
        cfg.timeoutMs);
    if (!d) return "";
    if (typeof d.data === "string") return d.data;
    if (Array.isArray(d.data)) return d.data[0] || "";
    return d.translations?.[0]?.text || "";
}

// ── 编辑器 ─────────────────────────────────────────────────────────────────

function getEditor(tp) {
    const app = tp.app || (typeof window !== "undefined" ? window.app : null);
    const ae = app && app.workspace && app.workspace.activeEditor;
    return (ae && ae.editor) ? ae.editor : null;
}

/**
 * 取要翻译的文本。
 * 有选区 → {text, mode:"selection"}；无选区 → 当前行 {text, mode:"line", line}
 */
function grabText(editor) {
    if (!editor) return { text: "", mode: "none" };
    const sel = editor.getSelection();
    if (sel && sel.trim()) return { text: sel, mode: "selection" };
    const line = editor.getCursor().line;
    const txt = editor.getLine(line);
    if (txt && txt.trim()) return { text: txt, mode: "line", line };
    return { text: "", mode: "none" };
}

/** 写回：选区模式交给 Templater（返回文本），整行模式自己改（返回空串） */
function writeBack(editor, grab, out) {
    if (grab.mode === "selection") return out;
    if (grab.mode === "line") {
        editor.setLine(grab.line, out);
        const end = { line: grab.line, ch: out.length };
        editor.setSelection(end, end);       // 收起选区，避免被空串覆盖
        return "";
    }
    return "";
}

// ── 核心 ───────────────────────────────────────────────────────────────────

async function run(tp, opts) {
    const editor = getEditor(tp);
    const grab = grabText(editor);
    if (!grab.text) {
        notify("没有选中内容，也没有可翻译的当前行");
        return "";
    }

    const app = tp.app || window.app;
    const cfg = await readConfig(app);

    let target = opts.to;
    if (target === "auto") target = CJK.test(grab.text) ? "EN" : "ZH";
    const source = target === "EN" && CJK.test(grab.text) ? "ZH" : cfg.autoSourceLang;

    const translated = await callApi(grab.text, source, target, cfg);
    if (!translated) {
        notify(cfg.enabled && cfg.provider !== "off"
            ? "翻译服务没有响应，内容保持原样"
            : "翻译未启用（见 translate.config.json）");
        return writeBack(editor, grab, grab.text);
    }

    let out = translated;

    if (opts.mode === "bilingual") {
        out = String(cfg.bilingualFormat)
            .replace("{original}", grab.text)
            .replace("{translated}", translated.replace(/\n/g, "\n> "));
    }

    if (opts.mode === "peek") {
        // 弹窗显示译文：Esc = 什么都不做，Enter = 用译文替换
        let confirmed = null;
        try {
            confirmed = await tp.system.prompt(
                `译文（Enter 替换原文，Esc 保持原样）`, translated, false, true);
        } catch (e) { confirmed = null; }
        if (confirmed === null || confirmed === undefined) {
            return writeBack(editor, grab, grab.text);   // 原样放回
        }
        out = confirmed;
    }

    return writeBack(editor, grab, out);
}

// ── 标题翻译 ───────────────────────────────────────────────────────────────

function titleCase(s) {
    const words = s.split(" ").filter(Boolean);
    return words.map((w, i) => {
        const lower = w.toLowerCase();
        if (KEEP.has(lower)) return KEEP.get(lower);
        if (/[A-Z]/.test(w.slice(1))) return w;
        if (i !== 0 && i !== words.length - 1 && SMALL.has(lower)) return lower;
        return lower.charAt(0).toUpperCase() + lower.slice(1);
    }).join(" ");
}

function normalizeTitle(raw, cfg) {
    let s = String(raw || "")
        .replace(/[\\/:*?"<>|#^[\]]/g, " ")
        .replace(/[，。；：！？、""''《》（）]/g, " ")
        .replace(/\s+/g, " ")
        .replace(/^[.\s]+|[.\s]+$/g, "");
    if (!s) return "";
    if (cfg.titleCase) s = titleCase(s);
    if (s.length > cfg.maxLength) {
        s = s.slice(0, cfg.maxLength);
        s = s.slice(0, Math.max(s.lastIndexOf(" "), 1)).trim() || s.trim();
    }
    return s;
}

function yamlArray(items) {
    if (!items || !items.length) return "[]";
    return "[" + items.map((s) => `"${String(s).replace(/"/g, '\\"')}"`).join(", ") + "]";
}

async function uniqueName(app, folder, name, currentPath) {
    let candidate = name;
    for (let i = 2; i < 50; i++) {
        const path = folder ? `${folder}/${candidate}.md` : `${candidate}.md`;
        const hit = app.vault.getAbstractFileByPath(path);
        if (!hit || hit.path === currentPath) return candidate;
        candidate = `${name} ${i}`;
    }
    return name;
}

async function title(tp) {
    const fallback = (original, reason) => ({
        english: original, original, alias: "",
        aliasYaml: "[]", translated: false, reason,
    });
    let original = "";
    try {
        original = String(tp.file.title || "").trim();
        if (!original) return fallback("", "空标题");
        if (/^\d{4}-(\d{2}-\d{2}|W\d{2})$/i.test(original)) {
            return fallback(original, "日期文件名，跳过");
        }

        const app = tp.app || window.app;
        const cfg = await readConfig(app);

        let english = original, translated = false, reason = "标题已是英文";

        if (CJK.test(original)) {
            const out = await callApi(original, cfg.sourceLang, cfg.targetLang, cfg);
            if (out && out.trim()) {
                english = out.trim(); translated = true; reason = "已翻译";
            } else {
                reason = cfg.enabled && cfg.provider !== "off"
                    ? "翻译服务不可用，保留原标题" : "翻译未启用，保留原标题";
            }
        }

        english = normalizeTitle(english, cfg) || original;
        const alias = (translated && cfg.keepOriginalAsAlias && english !== original)
            ? original : "";

        if (english && english !== original) {
            const folder = tp.file.folder(true) === "/" ? "" : tp.file.folder(true);
            const finalName = await uniqueName(app, folder, english, tp.file.path(true));
            try {
                await tp.file.rename(finalName);
                english = finalName;
            } catch (e) {
                return { english: original, original, alias,
                    aliasYaml: yamlArray(alias ? [alias] : []), translated,
                    reason: "重命名失败：" + (e && e.message) };
            }
        }
        return { english, original, alias,
            aliasYaml: yamlArray(alias ? [alias] : []), translated, reason };
    } catch (e) {
        return fallback(original, "脚本异常：" + (e && e.message));
    }
}


// ── 中文显示名 ─────────────────────────────────────────────────────────────

/**
 * 把当前笔记里所有 [[English Name]] 补成 [[English Name|中文别名]]。
 * 中文别名取自目标笔记 frontmatter 的 aliases 第一项。
 * 已经写了 | 的链接不动；找不到别名的不动。
 */
async function bilingualLinks(tp) {
    try {
        const app = tp.app || window.app;
        const editor = getEditor(tp);
        if (!editor) { notify("没有打开的笔记"); return ""; }

        const src = editor.getValue();
        const cur = app.workspace.getActiveFile();
        let changed = 0;

        const out = src.replace(/!?\[\[([^\]|#^]+)\]\]/g, (whole, target) => {
            if (whole.startsWith("!")) return whole;           // 嵌入不动
            const t = target.trim();
            if (!t) return whole;
            const f = app.metadataCache.getFirstLinkpathDest(t, cur ? cur.path : "");
            if (!f) return whole;
            const fm = app.metadataCache.getFileCache(f)?.frontmatter;
            let al = fm && fm.aliases;
            if (typeof al === "string") al = [al];
            if (!Array.isArray(al) || !al.length) return whole;
            const zh = String(al[0]).trim();
            if (!zh || zh === t) return whole;
            changed++;
            return `[[${t}|${zh}]]`;
        });

        if (!changed) { notify("没有可补中文名的链接"); return ""; }
        const pos = editor.getCursor();
        editor.setValue(out);
        editor.setCursor(pos);
        notify(`已给 ${changed} 个链接补上中文显示名`);
        return "";
    } catch (e) {
        notify("补中文名失败：" + (e && e.message));
        return "";
    }
}

// ── 对外接口 ───────────────────────────────────────────────────────────────

const MODES = [
    ["智能互译（有中文→英文，否则→中文）", { to: "auto", mode: "replace" }],
    ["译成英文", { to: "EN", mode: "replace" }],
    ["译成中文（任意语言→中文）", { to: "ZH", mode: "replace" }],
    ["双语对照（保留原文 + 译文）", { to: "auto", mode: "bilingual" }],
    ["先看译文再决定", { to: "auto", mode: "peek" }],
    ["把本篇标题译成英文并重命名", { special: "title" }],
    ["给本篇所有链接补上中文显示名", { special: "bilingual" }],
];

module.exports = {
    async auto(tp) { return await run(tp, { to: "auto", mode: "replace" }); },
    async toEN(tp) { return await run(tp, { to: "EN", mode: "replace" }); },
    async toZH(tp) { return await run(tp, { to: "ZH", mode: "replace" }); },
    async bilingual(tp) { return await run(tp, { to: "auto", mode: "bilingual" }); },
    async peek(tp) { return await run(tp, { to: "auto", mode: "peek" }); },
    title,
    bilingualLinks,

    async menu(tp) {
        let picked;
        try {
            picked = await tp.system.suggester(
                MODES.map((m) => m[0]), MODES.map((m) => m[1]), false, "选择翻译方式");
        } catch (e) { return ""; }
        if (!picked) return "";
        if (picked.special === "bilingual") return await bilingualLinks(tp);
        if (picked.special === "title") {
            const r = await title(tp);
            notify(r.translated ? `已重命名为：${r.english}` : `未改名（${r.reason}）`);
            return "";
        }
        return await run(tp, picked);
    },
};
