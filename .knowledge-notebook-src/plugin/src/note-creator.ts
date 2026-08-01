import { App, Modal, Notice, TFile, normalizePath } from "obsidian";
import type { LanguageService } from "./language";
import { applyNoteTemplate, normalizeEnglishFileName, NOTE_BLUEPRINTS } from "./note-core";

export class ChineseTitleNoteModal extends Modal {
  constructor(app: App, private readonly language: LanguageService) { super(app); }

  override onOpen(): void {
    this.contentEl.empty();
    this.modalEl.addClass("kn-note-creator-modal");
    this.contentEl.addClass("kn-note-creator");
    this.contentEl.createEl("h2", { text: "中文标题创建笔记" });

    const form = this.contentEl.createDiv({ cls: "kn-note-creator__form" });
    form.createEl("label", { text: "笔记类型", attr: { for: "kn-note-type" } });
    const type = form.createEl("select", { attr: { id: "kn-note-type" } });
    for (const blueprint of NOTE_BLUEPRINTS) type.createEl("option", { text: blueprint.label, value: blueprint.id });

    form.createEl("label", { text: "中文标题", attr: { for: "kn-note-chinese" } });
    const chinese = form.createEl("input", { type: "text", attr: { id: "kn-note-chinese", autocomplete: "off", placeholder: "例如：Python 对象模型" } });

    form.createEl("label", { text: "英文文件名", attr: { for: "kn-note-english" } });
    const english = form.createEl("input", { type: "text", attr: { id: "kn-note-english", autocomplete: "off", spellcheck: "false", placeholder: "python-object-model" } });
    const destination = form.createEl("p", { cls: "kn-note-creator__destination" });
    const status = form.createEl("p", { cls: "kn-note-creator__status", attr: { "aria-live": "polite" } });
    const actions = form.createDiv({ cls: "kn-quiz__actions" });
    const translate = actions.createEl("button", { text: "生成英文文件名" });
    const create = actions.createEl("button", { text: "创建", cls: "mod-cta" });
    actions.createEl("button", { text: "取消" }).addEventListener("click", () => this.close());

    const selectedBlueprint = () => NOTE_BLUEPRINTS.find((item) => item.id === type.value) ?? NOTE_BLUEPRINTS[0]!;
    const updateDestination = (): void => {
      const filename = normalizeEnglishFileName(english.value) || "…";
      destination.setText(`${selectedBlueprint().folder}/${filename}.md`);
    };
    const generate = async (): Promise<string> => {
      const source = chinese.value.normalize("NFC").trim();
      if (!source) throw new Error("中文标题不能为空。");
      status.setText("翻译中……");
      const translated = await this.language.translate(source, "zh-CN", "en");
      const filename = normalizeEnglishFileName(translated.text);
      if (!filename) throw new Error("无法生成英文文件名。");
      english.value = filename;
      updateDestination();
      status.setText("已生成");
      return filename;
    };

    translate.addEventListener("click", async () => {
      translate.disabled = true;
      try { await generate(); }
      catch (error) { status.setText(error instanceof Error ? error.message : String(error)); }
      finally { translate.disabled = false; }
    });
    create.addEventListener("click", async () => {
      create.disabled = true;
      try {
        const alias = chinese.value.normalize("NFC").trim();
        if (!alias) throw new Error("中文 alias 不能为空。");
        if (!english.value.trim()) { await generate(); return; }
        const filename = normalizeEnglishFileName(english.value);
        if (!filename) throw new Error("英文文件名无效；必须至少包含一个英文字母或数字。");
        english.value = filename;
        const blueprint = selectedBlueprint();
        const path = normalizePath(`${blueprint.folder}/${filename}.md`);
        const collision = this.app.vault.getFiles().find((file) => file.path.toLocaleLowerCase() === path.toLocaleLowerCase());
        if (collision) throw new Error(`文件已存在：${collision.path}`);
        const templateFile = this.app.vault.getAbstractFileByPath(blueprint.template);
        if (!(templateFile instanceof TFile)) throw new Error(`模板不存在：${blueprint.template}`);
        const template = await this.app.vault.cachedRead(templateFile);
        const file = await this.app.vault.create(path, applyNoteTemplate(template, filename, alias));
        await this.app.workspace.getLeaf(true).openFile(file);
        new Notice(`已创建：${path}`, 5000);
        this.close();
      } catch (error) {
        status.setText(error instanceof Error ? error.message : String(error));
      } finally {
        create.disabled = false;
      }
    });
    type.addEventListener("change", updateDestination);
    english.addEventListener("input", updateDestination);
    chinese.addEventListener("keydown", (event) => { if (event.key === "Enter") void generate().catch((error) => status.setText(error instanceof Error ? error.message : String(error))); });
    updateDestination();
    chinese.focus();
  }
}
