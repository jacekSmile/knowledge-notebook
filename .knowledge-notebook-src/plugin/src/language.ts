import { Modal, Notice, normalizePath, requestUrl, type App, type RequestUrlResponse } from "obsidian";
import type { KnowledgeNotebookSettings } from "./settings";

interface DictionaryMeaning { partOfSpeech?: string; definitions?: Array<{ definition?: string; example?: string }> }
interface DictionaryEntry { word?: string; phonetic?: string; phonetics?: Array<{ text?: string; audio?: string; sourceUrl?: string }>; meanings?: DictionaryMeaning[]; sourceUrls?: string[] }

interface CacheShape { version: 1; entries: Record<string, { fetchedAt: string; source: string; data: DictionaryEntry[] }> }

const OFFLINE_SOURCE = "https://raw.githubusercontent.com/matthewreagan/WebstersEnglishDictionary/master/dictionary.json";

function safeWord(value: string): string {
  return value.normalize("NFKC").trim().toLocaleLowerCase().replace(/[^a-z0-9' -]/gu, "").replace(/\s+/gu, " ").slice(0, 80);
}

function assertDomain(url: string, expected: string): void {
  const actual = new URL(url).hostname.toLocaleLowerCase();
  if (actual !== expected.toLocaleLowerCase()) throw new Error(`域名 ${actual} 未获准；当前许可为 ${expected}。`);
}

export class LanguageService {
  private readonly cacheRoot: string;
  private readonly cachePath: string;
  private readonly offlinePath: string;

  constructor(private readonly app: App, private readonly settings: KnowledgeNotebookSettings) {
    this.cacheRoot = normalizePath(`${app.vault.configDir}/plugins/knowledge-notebook-tools/device-cache`);
    this.cachePath = normalizePath(`${this.cacheRoot}/dictionary-cache.json`);
    this.offlinePath = normalizePath(`${this.cacheRoot}/webster-1913.json`);
  }

  private async ensureCache(): Promise<void> {
    if (!(await this.app.vault.adapter.exists(this.cacheRoot))) await this.app.vault.adapter.mkdir(this.cacheRoot);
  }

  private async loadCache(): Promise<CacheShape> {
    try { return JSON.parse(await this.app.vault.adapter.read(this.cachePath)) as CacheShape; }
    catch { return { version: 1, entries: {} }; }
  }

  async lookup(wordInput: string): Promise<{ entries: DictionaryEntry[]; source: string; cached: boolean }> {
    const word = safeWord(wordInput);
    if (!word) throw new Error("请输入英文单词。");
    const cache = await this.loadCache();
    const existing = cache.entries[word];
    if (existing) return { entries: existing.data, source: existing.source, cached: true };

    if (await this.app.vault.adapter.exists(this.offlinePath)) {
      try {
        const offline = JSON.parse(await this.app.vault.adapter.read(this.offlinePath)) as Record<string, string>;
        const definition = offline[word];
        if (definition) {
          return {
            entries: [{ word, meanings: [{ partOfSpeech: "Webster 1913", definitions: [{ definition }] }], sourceUrls: [OFFLINE_SOURCE] }],
            source: "Webster's Unabridged Dictionary 1913（本机离线副本）",
            cached: true,
          };
        }
      } catch { /* a corrupt optional dictionary must not block online lookup */ }
    }

    const url = `https://${this.settings.dictionaryDomain}/api/v2/entries/en/${encodeURIComponent(word)}`;
    assertDomain(url, this.settings.dictionaryDomain);
    const response = await requestUrl({ url, method: "GET", throw: false });
    if (response.status !== 200 || !Array.isArray(response.json)) throw new Error(`查词失败（HTTP ${response.status}）。`);
    const entries = response.json as DictionaryEntry[];
    cache.entries[word] = { fetchedAt: new Date().toISOString(), source: url, data: entries };
    await this.ensureCache();
    await this.app.vault.adapter.write(this.cachePath, JSON.stringify(cache));
    return { entries, source: url, cached: false };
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

  async playAudio(entry: DictionaryEntry): Promise<void> {
    const audio = entry.phonetics?.find((item) => item.audio)?.audio;
    if (!audio) throw new Error("来源没有提供发音音频。");
    const url = audio.startsWith("//") ? `https:${audio}` : audio;
    const host = new URL(url).hostname;
    if (!host.endsWith("dictionaryapi.dev")) throw new Error(`音频域名 ${host} 未在查词来源许可范围内。`);
    const response: RequestUrlResponse = await requestUrl({ url, method: "GET", throw: false });
    if (response.status !== 200) throw new Error(`音频下载失败（HTTP ${response.status}）。`);
    const objectUrl = URL.createObjectURL(new Blob([response.arrayBuffer], { type: "audio/mpeg" }));
    const player = new Audio(objectUrl);
    player.addEventListener("ended", () => URL.revokeObjectURL(objectUrl), { once: true });
    await player.play();
  }

  async saveWord(wordInput: string, result: { entries: DictionaryEntry[]; source: string }): Promise<string> {
    const word = safeWord(wordInput);
    const path = normalizePath(`03 English/Vocabulary/${word.replace(/\s+/gu, "-")}.md`);
    if (await this.app.vault.adapter.exists(path)) throw new Error(`笔记已存在：${path}`);
    const entry = result.entries[0] ?? {};
    const definitions = (entry.meanings ?? []).flatMap((meaning) =>
      (meaning.definitions ?? []).slice(0, 3).map((definition) =>
        `- **${meaning.partOfSpeech ?? "definition"}**：${definition.definition ?? ""}${definition.example ? `\n  - Example: ${definition.example}` : ""}`,
      ),
    );
    const phonetic = entry.phonetic ?? entry.phonetics?.find((item) => item.text)?.text ?? "";
    const content = `---\naliases:\n  - ${word}\ntags:\n  - english/vocabulary\nsource: "${result.source.replace(/"/gu, "'")}"\ncreated: ${new Date().toISOString().slice(0, 10)}\n---\n\n# ${word}\n\n## Pronunciation\n\n${phonetic || "（来源未提供）"}\n\n## Meanings\n\n${definitions.join("\n") || "- （来源未提供释义）"}\n\n## Recall card\n\n${word} 的中文含义或解释是什么？\n?\n${definitions[0]?.replace(/^- /u, "") || "请补充答案。"}\n`;
    await this.app.vault.create(path, content);
    return path;
  }

  async downloadOfflineDictionary(): Promise<void> {
    assertDomain(OFFLINE_SOURCE, this.settings.offlineDictionaryDomain);
    const response = await requestUrl({ url: OFFLINE_SOURCE, method: "GET", throw: false });
    if (response.status !== 200 || !response.text.trim().startsWith("{")) throw new Error(`离线词典下载失败（HTTP ${response.status}）。`);
    JSON.parse(response.text);
    await this.ensureCache();
    await this.app.vault.adapter.write(this.offlinePath, response.text);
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
    this.contentEl.addClass("kn-language");
    this.contentEl.createEl("h2", { text: "英文查词" });
    const input = this.contentEl.createEl("input", { type: "search", value: this.initial, attr: { placeholder: "输入英文单词", autocomplete: "off" } });
    const lookup = this.contentEl.createEl("button", { text: "查词" });
    const output = this.contentEl.createDiv({ cls: "kn-language__result", attr: { "aria-live": "polite" } });
    let current: { entries: DictionaryEntry[]; source: string } | null = null;
    const run = async (): Promise<void> => {
      output.setText("正在查询……");
      try {
        const result = await this.service.lookup(input.value);
        current = result;
        output.empty();
        output.createEl("p", { text: result.cached ? "来源：本机缓存" : `来源：${result.source}` });
        for (const entry of result.entries) {
          output.createEl("h3", { text: `${entry.word ?? input.value} ${entry.phonetic ?? ""}` });
          for (const meaning of entry.meanings ?? []) {
            output.createEl("h4", { text: meaning.partOfSpeech ?? "释义" });
            const list = output.createEl("ol");
            for (const definition of meaning.definitions?.slice(0, 5) ?? []) list.createEl("li", { text: definition.definition ?? "" });
          }
        }
        const actions = output.createDiv({ cls: "kn-quiz__actions" });
        actions.createEl("button", { text: "播放发音" }).addEventListener("click", async () => {
          try { await this.service.playAudio(result.entries[0] ?? {}); }
          catch (error) { new Notice(error instanceof Error ? error.message : String(error), 7000); }
        });
        actions.createEl("button", { text: "保存为单词笔记" }).addEventListener("click", async () => {
          try { new Notice(`已保存：${await this.service.saveWord(input.value, result)}`, 7000); }
          catch (error) { new Notice(error instanceof Error ? error.message : String(error), 7000); }
        });
      } catch (error) { output.setText(error instanceof Error ? error.message : String(error)); }
    };
    lookup.addEventListener("click", () => void run());
    input.addEventListener("keydown", (event) => { if (event.key === "Enter") void run(); });
    input.focus();
  }
}
