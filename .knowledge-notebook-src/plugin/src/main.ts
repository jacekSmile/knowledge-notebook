import {
  Editor,
  MarkdownView,
  Modal,
  Notice,
  Plugin,
  TFile,
  type WorkspaceLeaf,
} from "obsidian";
import { formatMarkdown, onlyScheduleCommentsChanged, type TextEdit } from "./formatter";
import { LanguageService, WordLookupModal } from "./language";
import { ChineseTitleNoteModal } from "./note-creator";
import { runPreflight } from "./preflight";
import { parseQuiz, QuizRenderChild } from "./quiz";
import { RecoveryStore } from "./recovery";
import {
  DEFAULT_SETTINGS,
  KnowledgeNotebookSettingTab,
  type KnowledgeNotebookSettings,
} from "./settings";

class TranslationModal extends Modal {
  constructor(
    app: Plugin["app"],
    private readonly service: LanguageService,
    private readonly source: string,
    private readonly accept?: (translated: string) => void,
  ) { super(app); }
  override onOpen(): void {
    this.contentEl.empty();
    this.modalEl.addClass("kn-translation-modal");
    this.contentEl.addClass("kn-translation");
    this.contentEl.createEl("h2", { text: "手动翻译" });
    const target = this.contentEl.createEl("select", { attr: { "aria-label": "目标语言" } });
    target.createEl("option", { text: "翻译为英文", attr: { value: "en" } });
    target.createEl("option", { text: "翻译为中文", attr: { value: "zh-CN" } });
    target.value = /\p{Script=Han}/u.test(this.source) ? "en" : "zh-CN";
    const output = this.contentEl.createEl("textarea", { attr: { rows: "8", readonly: "true", "aria-label": "翻译结果" } });
    const actions = this.contentEl.createDiv({ cls: "kn-quiz__actions" });
    let translated = "";
    actions.createEl("button", { text: "开始翻译" }).addEventListener("click", async () => {
      output.value = "正在翻译……";
      try { translated = (await this.service.translate(this.source, "auto", target.value)).text; output.value = translated; }
      catch (error) { output.value = error instanceof Error ? error.message : String(error); }
    });
    if (this.accept) actions.createEl("button", { text: "使用结果", cls: "mod-cta" }).addEventListener("click", () => {
      if (!translated) { new Notice("无翻译结果。", 3000); return; }
      this.accept?.(translated);
      this.close();
    });
    actions.createEl("button", { text: "复制结果" }).addEventListener("click", async () => {
      if (!translated) return;
      await navigator.clipboard.writeText(translated);
      new Notice("翻译结果已复制。", 3000);
    });
  }
}

export default class KnowledgeNotebookTools extends Plugin {
  override settings: KnowledgeNotebookSettings = { ...DEFAULT_SETTINGS };
  private language!: LanguageService;
  private recovery!: RecoveryStore;
  private status!: HTMLElement;
  private timers = new Map<string, number>();
  private lastSeen = new Map<string, string>();
  private writing = new Set<string>();

  override async onload(): Promise<void> {
    this.settings = { ...DEFAULT_SETTINGS, ...(await this.loadData() as Partial<KnowledgeNotebookSettings> | null ?? {}) };
    if (this.settings.dictionaryDomain === "api.dictionaryapi.dev") {
      this.settings.dictionaryDomain = DEFAULT_SETTINGS.dictionaryDomain;
      await this.saveData(this.settings);
    }
    this.language = new LanguageService(this.app, this.settings);
    this.recovery = new RecoveryStore(this.app);
    this.status = this.addStatusBarItem();
    this.status.addClass("current-line-note-count-status");
    this.status.setText("KN：准备就绪");
    this.addSettingTab(new KnowledgeNotebookSettingTab(this.app, this, this.settings, {
      save: async () => this.saveData(this.settings),
      clearDeviceCache: async () => this.language.clearCache(),
    }));

    this.registerMarkdownCodeBlockProcessor("kn-quiz", (source, element, context) => {
      try { context.addChild(new QuizRenderChild(element, parseQuiz(source))); }
      catch (error) { element.createEl("pre", { cls: "kn-quiz__error", text: `题目格式错误：${error instanceof Error ? error.message : String(error)}` }); }
    });
    this.registerMarkdownCodeBlockProcessor("kn-answer", (source, element) => {
      const details = element.createEl("details", { cls: "kn-answer" });
      details.createEl("summary", { text: "显示参考答案" });
      details.createEl("div", { text: source.trim() });
    });

    this.addCommand({ id: "format-current-note", name: "格式化当前笔记", editorCallback: (editor, view) => void this.formatEditor(editor, view.file) });
    this.addCommand({ id: "create-note-from-chinese-title", name: "中文标题创建笔记", callback: () => new ChineseTitleNoteModal(this.app, this.language).open() });
    this.addCommand({ id: "run-preflight", name: "运行安全预检", callback: () => void this.preflight() });
    this.addCommand({ id: "lookup-word", name: "英文查词", editorCallback: (editor) => new WordLookupModal(this.app, this.language, editor.getSelection()).open() });
    this.addCommand({ id: "translate-selection", name: "翻译所选文字", editorCheckCallback: (checking, editor) => {
      const selection = editor.getSelection().trim();
      if (!selection) return false;
      if (!checking) new TranslationModal(this.app, this.language, selection, (translated) => editor.replaceSelection(translated)).open();
      return true;
    }});
    this.addCommand({ id: "translate-focused-input", name: "翻译当前输入框", checkCallback: (checking) => {
      const input = this.focusedTextInput();
      if (!input) return false;
      if (!checking) this.openInputTranslation(input);
      return true;
    }});
    this.addCommand({ id: "restore-latest-format-snapshot", name: "恢复当前笔记的最近格式化快照", checkCallback: (checking) => {
      const file = this.app.workspace.getActiveFile();
      if (!file) return false;
      if (!checking) void this.restore(file);
      return true;
    }});

    this.registerEvent(this.app.workspace.on("editor-change", (editor, info) => {
      if (!this.settings.formatOnIdle || !info.file) return;
      this.schedule(info.file.path, () => void this.formatEditor(editor, info.file));
    }));
    this.registerEvent(this.app.workspace.on("active-leaf-change", (leaf: WorkspaceLeaf | null) => {
      const view = leaf?.view instanceof MarkdownView ? leaf.view : null;
      if (view?.file) this.schedule(view.file.path, () => void this.formatEditor(view.editor, view.file));
    }));
    this.registerEvent(this.app.vault.on("create", (file) => {
      if (file instanceof TFile && file.extension === "md") this.schedule(file.path, () => void this.formatFile(file));
    }));
    this.registerEvent(this.app.vault.on("modify", (file) => {
      if (file instanceof TFile && file.extension === "md" && !this.writing.has(file.path)) {
        this.schedule(file.path, () => void this.formatFile(file));
      }
    }));
    this.registerDomEvent(document, "keydown", (event) => {
      if (!(event.ctrlKey || event.metaKey) || !event.shiftKey || event.key.toLocaleLowerCase() !== "u") return;
      const input = this.focusedTextInput();
      if (!input) return;
      event.preventDefault();
      event.stopPropagation();
      this.openInputTranslation(input);
    }, true);
    this.app.workspace.onLayoutReady(() => void this.initializeSeen());
  }

  override onunload(): void {
    for (const timer of this.timers.values()) window.clearTimeout(timer);
  }

  private schedule(key: string, task: () => void): void {
    const previous = this.timers.get(key);
    if (previous !== undefined) window.clearTimeout(previous);
    this.timers.set(key, window.setTimeout(() => {
      this.timers.delete(key);
      task();
    }, this.settings.idleDelayMs));
    this.status.setText(`KN：等待格式化 ${this.timers.size}`);
  }

  private focusedTextInput(): HTMLInputElement | HTMLTextAreaElement | null {
    const active = document.activeElement;
    if (active instanceof HTMLTextAreaElement) return active;
    if (active instanceof HTMLInputElement && !["button", "checkbox", "file", "hidden", "radio", "range", "submit"].includes(active.type)) return active;
    return null;
  }

  private openInputTranslation(input: HTMLInputElement | HTMLTextAreaElement): void {
    const start = input.selectionStart ?? 0;
    const end = input.selectionEnd ?? input.value.length;
    const hasSelection = end > start;
    const source = (hasSelection ? input.value.slice(start, end) : input.value).trim();
    if (!source) { new Notice("当前输入框没有可翻译文字。", 3000); return; }
    const replaceFrom = hasSelection ? start : 0;
    const replaceTo = hasSelection ? end : input.value.length;
    new TranslationModal(this.app, this.language, source, (translated) => {
      input.setRangeText(translated, replaceFrom, replaceTo, "end");
      input.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertReplacementText", data: translated }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
      input.focus();
    }).open();
  }

  private async initializeSeen(): Promise<void> {
    for (const file of this.app.vault.getMarkdownFiles()) this.lastSeen.set(file.path, await this.app.vault.cachedRead(file));
    await this.preflight(false);
  }

  private applyEditorEdits(editor: Editor, edits: readonly TextEdit[]): void {
    for (const edit of [...edits].sort((a, b) => b.from - a.from)) {
      editor.replaceRange(edit.insert, editor.offsetToPos(edit.from), editor.offsetToPos(edit.to));
    }
  }

  private async formatEditor(editor: Editor, file: TFile | null): Promise<void> {
    if (!file || this.writing.has(file.path)) return;
    const before = editor.getValue();
    const previous = this.lastSeen.get(file.path);
    if (previous && onlyScheduleCommentsChanged(previous, before)) {
      this.lastSeen.set(file.path, before);
      this.status.setText("KN：SR 状态未触碰");
      return;
    }
    const result = formatMarkdown(before);
    if (result.diagnostics.some((item) => item.severity === "error")) {
      this.status.setText("KN：需人工检查");
      return;
    }
    if (result.text !== before) {
      await this.recovery.save(file, before);
      this.writing.add(file.path);
      try { this.applyEditorEdits(editor, result.edits); }
      finally { this.writing.delete(file.path); }
    }
    this.lastSeen.set(file.path, result.text);
    this.status.setText(result.text === before ? "KN：已合规" : "KN：已最小格式化");
  }

  private async formatFile(file: TFile): Promise<void> {
    const before = await this.app.vault.cachedRead(file);
    const previous = this.lastSeen.get(file.path);
    if (previous && onlyScheduleCommentsChanged(previous, before)) {
      this.lastSeen.set(file.path, before);
      return;
    }
    const result = formatMarkdown(before);
    if (result.text === before || result.diagnostics.some((item) => item.severity === "error")) {
      this.lastSeen.set(file.path, before);
      return;
    }
    await this.recovery.save(file, before);
    this.writing.add(file.path);
    try { await this.app.vault.process(file, () => result.text); }
    finally { this.writing.delete(file.path); }
    this.lastSeen.set(file.path, result.text);
  }

  private async preflight(showNotice = true): Promise<void> {
    const issues = await runPreflight(this.app);
    this.status.setText(issues.length ? `KN：${issues.length} 项需检查` : "KN：预检通过");
    if (showNotice) new Notice(issues.length ? issues.map((item) => `${item.path}：${item.message}`).slice(0, 8).join("\n") : "安全预检通过。", 8000);
  }

  private async restore(file: TFile): Promise<void> {
    const snapshot = await this.recovery.latest(file);
    if (snapshot === null) { new Notice("当前笔记没有可恢复的格式化快照。", 5000); return; }
    const current = await this.app.vault.cachedRead(file);
    await this.recovery.save(file, current);
    this.writing.add(file.path);
    try { await this.app.vault.process(file, () => snapshot); }
    finally { this.writing.delete(file.path); }
    this.lastSeen.set(file.path, snapshot);
    new Notice("已恢复最近快照；当前版本也已另存为恢复快照。", 6000);
  }
}
