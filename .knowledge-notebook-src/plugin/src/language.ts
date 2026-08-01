import { Modal, Notice, normalizePath, requestUrl, type App, type RequestUrlResponse } from "obsidian";
import type { KnowledgeNotebookSettings } from "./settings";
import {
  buildYoudaoWordMarkdown,
  normalizeYoudaoData,
  parseYoudaoJson,
  parseYoudaoPage,
  safeEnglishWord,
  youdaoSentenceVoiceUrl,
  youdaoWordVoiceUrl,
  type SavedAudio,
  type YoudaoData,
  type YoudaoLookupResult,
} from "./youdao";

interface CachedLookup {
  data: YoudaoData;
  source: "youdao-api" | "youdao-page";
  sourceUrl: string;
}

interface CacheShape {
  version: 2;
  entries: Record<string, { fetchedAt: string; result: CachedLookup }>;
}

const YOUDAO_PAGE_DOMAIN = "www.youdao.com";
const YOUDAO_AUDIO_DOMAIN = "dict.youdao.com";
const AUDIO_ROOT = "07 Attachments/Audio";
const REQUEST_HEADERS = {
  Accept: "application/json,text/html;q=0.9,*/*;q=0.8",
  "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
  Referer: "https://www.youdao.com/",
};

function assertDomain(url: string, expected: string): void {
  const actual = new URL(url).hostname.toLocaleLowerCase();
  if (actual !== expected.toLocaleLowerCase()) throw new Error(`域名 ${actual} 未获准；当前许可为 ${expected}。`);
}

function sourceLabel(result: YoudaoLookupResult): string {
  return result.cached ? "有道词典 · 缓存" : result.source === "youdao-page" ? "有道词典 · 页面" : "有道词典";
}

function safeAudioName(word: string): string {
  return word.replace(/[^a-z0-9'-]+/giu, "-").replace(/^-+|-+$/gu, "").toLocaleLowerCase();
}

function section(root: HTMLElement, title: string): HTMLElement {
  const element = root.createEl("section", { cls: "kn-language__section" });
  element.createEl("h3", { text: title });
  return element;
}

export class LanguageService {
  private readonly cacheRoot: string;
  private readonly cachePath: string;
  private transientPlayer: HTMLAudioElement | null = null;
  private transientUrls = new Set<string>();
  private audioSession = 0;

  constructor(private readonly app: App, private readonly settings: KnowledgeNotebookSettings) {
    this.cacheRoot = normalizePath(`${app.vault.configDir}/plugins/knowledge-notebook-tools/device-cache`);
    this.cachePath = normalizePath(`${this.cacheRoot}/youdao-cache-v2.json`);
  }

  private async ensureCache(): Promise<void> {
    if (!(await this.app.vault.adapter.exists(this.cacheRoot))) await this.app.vault.adapter.mkdir(this.cacheRoot);
  }

  private async loadCache(): Promise<CacheShape> {
    try {
      const parsed = JSON.parse(await this.app.vault.adapter.read(this.cachePath)) as Partial<CacheShape>;
      if (parsed.version === 2 && parsed.entries && typeof parsed.entries === "object") return parsed as CacheShape;
    } catch { /* an absent or corrupt device cache is a miss */ }
    return { version: 2, entries: {} };
  }

  private async request(url: string, binary = false): Promise<RequestUrlResponse> {
    let finalError: unknown;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      if (attempt > 0) await new Promise((resolve) => window.setTimeout(resolve, 350 * (2 ** attempt)));
      try {
        const response = await requestUrl({ url, method: "GET", headers: REQUEST_HEADERS, throw: false });
        if (response.status >= 200 && response.status < 300 && (!binary || response.arrayBuffer.byteLength >= 512)) return response;
        finalError = new Error(`HTTP ${response.status}`);
        if (binary && (response.status === 404 || response.status === 500)) break;
      } catch (error) { finalError = error; }
    }
    throw new Error(finalError instanceof Error ? finalError.message : "网络请求失败。");
  }

  private async storeLookup(word: string, result: CachedLookup): Promise<void> {
    const cache = await this.loadCache();
    cache.entries[word] = {
      fetchedAt: new Date().toISOString(),
      result: { ...result, data: normalizeYoudaoData(result.data) },
    };
    await this.ensureCache();
    await this.app.vault.adapter.write(this.cachePath, JSON.stringify(cache));
  }

  async lookup(wordInput: string): Promise<YoudaoLookupResult> {
    const word = safeEnglishWord(wordInput);
    if (!word) throw new Error("请输入英文单词。");
    const cache = await this.loadCache();
    const existing = cache.entries[word];
    if (existing) {
      const data = normalizeYoudaoData(existing.result.data);
      if (JSON.stringify(data) !== JSON.stringify(existing.result.data)) {
        existing.result = { ...existing.result, data };
        await this.ensureCache();
        await this.app.vault.adapter.write(this.cachePath, JSON.stringify(cache));
      }
      return { ...existing.result, data, cached: true };
    }

    const sourceUrl = `https://${YOUDAO_PAGE_DOMAIN}/result?word=${encodeURIComponent(word)}&lang=en`;
    const apiUrl = `https://${this.settings.dictionaryDomain}/jsonapi_s?doctype=json&jsonversion=4&q=${encodeURIComponent(word)}`;
    assertDomain(apiUrl, this.settings.dictionaryDomain);
    try {
      const response = await this.request(apiUrl);
      const data = parseYoudaoJson(response.json, word);
      if (data) {
        const stored: CachedLookup = { data, source: "youdao-api", sourceUrl };
        await this.storeLookup(word, stored);
        return { ...stored, cached: false };
      }
    } catch { /* use the official result page */ }

    assertDomain(sourceUrl, YOUDAO_PAGE_DOMAIN);
    try {
      const response = await this.request(sourceUrl);
      const data = parseYoudaoPage(response.text, word);
      if (data) {
        const stored: CachedLookup = { data, source: "youdao-page", sourceUrl };
        await this.storeLookup(word, stored);
        return { ...stored, cached: false };
      }
    } catch { /* report a stable error below */ }
    throw new Error("有道词典查询失败。");
  }

  async translate(text: string, from = "auto", to = "zh-CN"): Promise<{ text: string; source: string }> {
    const cleaned = text.trim();
    if (!cleaned) throw new Error("没有可翻译的文字。");
    if (cleaned.length > 1000) throw new Error("一次最多翻译 1000 个字符。");
    if (!["auto", "zh-CN", "en"].includes(from) || !["zh-CN", "en"].includes(to)) throw new Error("当前只允许中英文互译。");
    const url = `https://${this.settings.translationDomain}/get?q=${encodeURIComponent(cleaned)}&langpair=${encodeURIComponent(`${from}|${to}`)}`;
    assertDomain(url, this.settings.translationDomain);
    const response = await requestUrl({ url, method: "GET", throw: false });
    const translated = (response.json as { responseData?: { translatedText?: string } } | undefined)?.responseData?.translatedText;
    if (response.status !== 200 || !translated || /MYMEMORY WARNING/iu.test(translated)) throw new Error(`翻译失败（HTTP ${response.status}）。`);
    const decoder = document.createElement("textarea");
    decoder.innerHTML = translated;
    return { text: decoder.value, source: url };
  }

  async playAudio(url: string): Promise<void> {
    assertDomain(url, YOUDAO_AUDIO_DOMAIN);
    this.releaseTransientAudio();
    const session = this.audioSession;
    const response = await this.request(url, true);
    if (session !== this.audioSession) return;
    const objectUrl = URL.createObjectURL(new Blob([response.arrayBuffer], { type: "audio/mpeg" }));
    this.transientUrls.add(objectUrl);
    const player = new Audio(objectUrl);
    this.transientPlayer = player;
    const release = (): void => {
      URL.revokeObjectURL(objectUrl);
      this.transientUrls.delete(objectUrl);
      if (this.transientPlayer === player) this.transientPlayer = null;
    };
    player.addEventListener("ended", release, { once: true });
    player.addEventListener("error", release, { once: true });
    try { await player.play(); }
    catch (error) { release(); throw error; }
  }

  releaseTransientAudio(): void {
    this.audioSession += 1;
    this.transientPlayer?.pause();
    this.transientPlayer = null;
    for (const url of this.transientUrls) URL.revokeObjectURL(url);
    this.transientUrls.clear();
  }

  private async preparePersistentAudio(word: string, data: YoudaoData): Promise<{
    saved: SavedAudio;
    staged: Array<{ path: string; buffer: ArrayBuffer }>;
  }> {
    const stem = safeAudioName(word);
    const saved: SavedAudio = { uk: "", us: "", examples: [] };
    const staged: Array<{ path: string; buffer: ArrayBuffer }> = [];
    const prepare = async (url: string, path: string): Promise<string> => {
      if (await this.app.vault.adapter.exists(path)) return path;
      try {
        assertDomain(url, YOUDAO_AUDIO_DOMAIN);
        const response = await this.request(url, true);
        staged.push({ path, buffer: response.arrayBuffer });
        return path;
      } catch { return ""; }
    };
    saved.uk = await prepare(youdaoWordVoiceUrl(word, "uk", data.ukVoiceKey), normalizePath(`${AUDIO_ROOT}/${stem}.uk.mp3`));
    saved.us = await prepare(youdaoWordVoiceUrl(word, "us", data.usVoiceKey), normalizePath(`${AUDIO_ROOT}/${stem}.us.mp3`));
    for (const [index, example] of data.examples.slice(0, 8).entries()) {
      const url = youdaoSentenceVoiceUrl(example.voiceKey);
      saved.examples.push(url ? await prepare(url, normalizePath(`${AUDIO_ROOT}/${stem}.sent${index + 1}.mp3`)) : "");
    }
    return { saved, staged };
  }

  async saveWord(wordInput: string, result: YoudaoLookupResult): Promise<string> {
    const word = safeEnglishWord(wordInput || result.data.word);
    if (!word) throw new Error("英文单词无效。");
    const path = normalizePath(`03 English/Vocabulary/${word.replace(/\s+/gu, "-")}.md`);
    if (await this.app.vault.adapter.exists(path)) throw new Error(`笔记已存在：${path}`);
    const { saved, staged } = await this.preparePersistentAudio(word, result.data);
    const createdAudio: string[] = [];
    try {
      if (!(await this.app.vault.adapter.exists(AUDIO_ROOT))) await this.app.vault.adapter.mkdir(AUDIO_ROOT);
      for (const item of staged) {
        await this.app.vault.createBinary(item.path, item.buffer);
        createdAudio.push(item.path);
      }
      const content = buildYoudaoWordMarkdown(
        { ...result.data, word },
        result.sourceUrl,
        saved,
        new Date().toISOString().slice(0, 10),
      );
      await this.app.vault.create(path, content);
      return path;
    } catch (error) {
      for (const audioPath of createdAudio.reverse()) {
        try { await this.app.vault.adapter.remove(audioPath); } catch { /* rollback only files created by this save */ }
      }
      throw error;
    }
  }

  async clearCache(): Promise<void> {
    if (await this.app.vault.adapter.exists(this.cacheRoot)) {
      const listing = await this.app.vault.adapter.list(this.cacheRoot);
      for (const file of listing.files) await this.app.vault.adapter.remove(file);
      for (const folder of listing.folders) await this.app.vault.adapter.rmdir(folder, true);
    }
  }
}

export class WordLookupModal extends Modal {
  constructor(app: App, private readonly service: LanguageService, private readonly initial = "") { super(app); }

  override onOpen(): void {
    this.contentEl.empty();
    this.modalEl.addClass("kn-language-modal");
    this.contentEl.addClass("kn-language");
    this.contentEl.createEl("h2", { text: "英文查词" });
    const search = this.contentEl.createDiv({ cls: "kn-language__search" });
    const input = search.createEl("input", { type: "search", value: this.initial, attr: { placeholder: "英文单词", autocomplete: "off", "aria-label": "英文单词" } });
    const lookup = search.createEl("button", { text: "查词", cls: "mod-cta" });
    const output = this.contentEl.createDiv({ cls: "kn-language__result", attr: { "aria-live": "polite" } });

    const run = async (): Promise<void> => {
      this.service.releaseTransientAudio();
      lookup.disabled = true;
      output.setText("查询中……");
      try {
        const result = await this.service.lookup(input.value);
        output.empty();
        const heading = output.createDiv({ cls: "kn-language__heading" });
        heading.createEl("h2", { text: result.data.word });
        heading.createSpan({ cls: "kn-language__source", text: sourceLabel(result) });
        const phonetics = output.createDiv({ cls: "kn-language__phonetics" });
        if (result.data.ukPhonetic) phonetics.createSpan({ text: `英 ${result.data.ukPhonetic}` });
        if (result.data.usPhonetic) phonetics.createSpan({ text: `美 ${result.data.usPhonetic}` });
        const actions = output.createDiv({ cls: "kn-quiz__actions kn-language__actions" });
        const audioAction = (label: string, url: string): void => {
          actions.createEl("button", { text: label }).addEventListener("click", async () => {
            try { await this.service.playAudio(url); }
            catch (error) { new Notice(error instanceof Error ? error.message : String(error), 7000); }
          });
        };
        audioAction("英音", youdaoWordVoiceUrl(result.data.word, "uk", result.data.ukVoiceKey));
        audioAction("美音", youdaoWordVoiceUrl(result.data.word, "us", result.data.usVoiceKey));
        const save = actions.createEl("button", { text: "保存", cls: "mod-cta" });
        save.addEventListener("click", async () => {
          save.disabled = true;
          try {
            const path = await this.service.saveWord(input.value, result);
            save.setText("已保存");
            new Notice(path, 6000);
          } catch (error) {
            save.disabled = false;
            new Notice(error instanceof Error ? error.message : String(error), 7000);
          }
        });
        const sourceLink = actions.createEl("a", { text: "有道", cls: "kn-language__link", attr: { href: result.sourceUrl, target: "_blank", rel: "noopener" } });

        if (result.data.meanings.length > 0) {
          const meanings = section(output, "释义").createEl("ul");
          for (const item of result.data.meanings) meanings.createEl("li", { text: `${item.partOfSpeech ? `${item.partOfSpeech} ` : ""}${item.chinese}` });
        }
        if (result.data.forms.length > 0) {
          const forms = section(output, "变形").createDiv({ cls: "kn-language__chips" });
          for (const item of result.data.forms) forms.createSpan({ text: `${item.name} ${item.value}` });
        }
        if (result.data.definitions.length > 0) {
          const definitions = section(output, "英英释义").createEl("ol");
          for (const item of result.data.definitions.slice(0, 12)) {
            const row = definitions.createEl("li");
            row.createSpan({ text: `${item.partOfSpeech ? `${item.partOfSpeech} ` : ""}${item.definition}${item.chinese ? `　${item.chinese}` : ""}` });
          }
        }
        if (result.data.examples.length > 0) {
          const examples = section(output, "例句").createDiv();
          result.data.examples.slice(0, 8).forEach((item) => {
            const row = examples.createDiv({ cls: "kn-language__example" });
            row.createEl("p", { text: item.english });
            if (item.chinese) row.createEl("p", { cls: "kn-language__translation", text: item.chinese });
            const voiceUrl = youdaoSentenceVoiceUrl(item.voiceKey);
            if (voiceUrl) row.createEl("button", { text: "播放", cls: "kn-language__small-button" }).addEventListener("click", async () => {
              try { await this.service.playAudio(voiceUrl); }
              catch (error) { new Notice(error instanceof Error ? error.message : String(error), 7000); }
            });
          });
        }
        if (result.data.phrases.length > 0) {
          const phrases = section(output, "搭配").createEl("ul");
          for (const item of result.data.phrases.slice(0, 15)) phrases.createEl("li", { text: `${item.phrase}　${item.chinese}` });
        }
        if (result.data.etymology.length > 0) {
          const etymology = section(output, "词源").createEl("ul");
          for (const item of result.data.etymology) etymology.createEl("li", { text: `${item.meaning}${item.analysis ? `：${item.analysis}` : ""}` });
        }
        if (result.data.synonyms.length > 0) {
          const synonyms = section(output, "同义词").createEl("ul");
          for (const item of result.data.synonyms.slice(0, 8)) synonyms.createEl("li", { text: `${item.partOfSpeech ? `${item.partOfSpeech} ` : ""}${item.chinese}：${item.words.join(", ")}` });
        }
        if (result.data.comparisons.length > 0) {
          const comparisons = section(output, "辨析").createEl("ul");
          for (const group of result.data.comparisons) for (const item of group.usages) comparisons.createEl("li", { text: `${item.word}：${item.usage}` });
        }
      } catch (error) { output.setText(error instanceof Error ? error.message : String(error)); }
      finally { lookup.disabled = false; }
    };
    lookup.addEventListener("click", () => void run());
    input.addEventListener("keydown", (event) => { if (event.key === "Enter") void run(); });
    input.focus();
  }

  override onClose(): void {
    this.service.releaseTransientAudio();
    this.contentEl.empty();
  }
}
