import { App, Notice, PluginSettingTab, Setting, type Plugin } from "obsidian";

export interface KnowledgeNotebookSettings {
  formatOnIdle: boolean;
  idleDelayMs: number;
  dictionaryDomain: string;
  translationDomain: string;
}

export const DEFAULT_SETTINGS: KnowledgeNotebookSettings = {
  formatOnIdle: true,
  idleDelayMs: 1000,
  dictionaryDomain: "dict.youdao.com",
  translationDomain: "api.mymemory.translated.net",
};

export interface SettingsActions {
  clearDeviceCache(): Promise<void>;
  save(): Promise<void>;
}

export class KnowledgeNotebookSettingTab extends PluginSettingTab {
  constructor(
    app: App,
    plugin: Plugin,
    private readonly settings: KnowledgeNotebookSettings,
    private readonly actions: SettingsActions,
  ) {
    super(app, plugin);
  }

  override display(): void {
    this.containerEl.empty();
    this.containerEl.createEl("h2", { text: "Knowledge Notebook Tools" });
    new Setting(this.containerEl)
      .setName("停止输入后自动格式化")
      .setDesc("Markdown 确定性格式化。")
      .addToggle((toggle) => toggle.setValue(this.settings.formatOnIdle).onChange(async (value) => {
        this.settings.formatOnIdle = value;
        await this.actions.save();
      }));
    new Setting(this.containerEl)
      .setName("去抖延迟（毫秒）")
      .setDesc("500–5000。")
      .addText((text) => text.setValue(String(this.settings.idleDelayMs)).onChange(async (value) => {
        const parsed = Number.parseInt(value, 10);
        if (Number.isFinite(parsed)) this.settings.idleDelayMs = Math.max(500, Math.min(5000, parsed));
        await this.actions.save();
      }));
    for (const [name, description, key] of [
      ["有道数据域名", "dict.youdao.com", "dictionaryDomain"],
      ["翻译域名", "api.mymemory.translated.net", "translationDomain"],
    ] as const) {
      new Setting(this.containerEl).setName(name).setDesc(description).addText((text) =>
        text.setValue(this.settings[key]).onChange(async (value) => {
          this.settings[key] = value.trim().toLowerCase();
          await this.actions.save();
        }),
      );
    }
    new Setting(this.containerEl)
      .setName("清空设备缓存")
      .setDesc("有道查词响应。")
      .addButton((button) => button.setWarning().setButtonText("清空缓存").onClick(async () => {
        await this.actions.clearDeviceCache();
        new Notice("设备缓存已清空。", 5000);
      }));
  }
}
