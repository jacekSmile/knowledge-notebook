import { App, Notice, PluginSettingTab, Setting, type Plugin } from "obsidian";

export interface KnowledgeNotebookSettings {
  formatOnIdle: boolean;
  idleDelayMs: number;
  dictionaryDomain: string;
  translationDomain: string;
  offlineDictionaryDomain: string;
}

export const DEFAULT_SETTINGS: KnowledgeNotebookSettings = {
  formatOnIdle: true,
  idleDelayMs: 1000,
  dictionaryDomain: "api.dictionaryapi.dev",
  translationDomain: "api.mymemory.translated.net",
  offlineDictionaryDomain: "raw.githubusercontent.com",
};

export interface SettingsActions {
  clearDeviceCache(): Promise<void>;
  downloadOfflineDictionary(): Promise<void>;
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
    this.containerEl.createEl("p", {
      text: "规则版本 1.1.0。联网功能只会在你点击标题翻译、查词、翻译、播放音频或下载离线词典后执行。",
    });
    new Setting(this.containerEl)
      .setName("停止输入后自动格式化")
      .setDesc("只处理普通 Markdown 文本的确定性小修复；保护 YAML、代码、链接、卡片和 SR 注释。")
      .addToggle((toggle) => toggle.setValue(this.settings.formatOnIdle).onChange(async (value) => {
        this.settings.formatOnIdle = value;
        await this.actions.save();
      }));
    new Setting(this.containerEl)
      .setName("去抖延迟（毫秒）")
      .setDesc("推荐 1000；有效范围 500–5000。")
      .addText((text) => text.setValue(String(this.settings.idleDelayMs)).onChange(async (value) => {
        const parsed = Number.parseInt(value, 10);
        if (Number.isFinite(parsed)) this.settings.idleDelayMs = Math.max(500, Math.min(5000, parsed));
        await this.actions.save();
      }));
    for (const [name, description, key] of [
      ["查词许可域名", "默认 Free Dictionary API。", "dictionaryDomain"],
      ["翻译许可域名", "默认 MyMemory 公共接口；只发送你主动提交的文字。", "translationDomain"],
      ["离线词典许可域名", "默认 GitHub raw，用于下载 Webster 1913 公版词典。", "offlineDictionaryDomain"],
    ] as const) {
      new Setting(this.containerEl).setName(name).setDesc(description).addText((text) =>
        text.setValue(this.settings[key]).onChange(async (value) => {
          this.settings[key] = value.trim().toLowerCase();
          await this.actions.save();
        }),
      );
    }
    new Setting(this.containerEl)
      .setName("下载离线 Webster 1913 词典")
      .setDesc("仅当前设备保存，不进入 Vault 或 Git；文件较大。点击才联网。")
      .addButton((button) => button.setButtonText("下载").onClick(async () => {
        button.setDisabled(true);
        try {
          await this.actions.downloadOfflineDictionary();
          new Notice("离线词典下载完成。", 6000);
        } catch (error) {
          new Notice(`下载失败：${error instanceof Error ? error.message : String(error)}`, 8000);
        } finally {
          button.setDisabled(false);
        }
      }));
    new Setting(this.containerEl)
      .setName("清空设备缓存")
      .setDesc("清除查词、音频和离线词典缓存；不会删除任何 Markdown 笔记。")
      .addButton((button) => button.setWarning().setButtonText("清空缓存").onClick(async () => {
        await this.actions.clearDeviceCache();
        new Notice("设备缓存已清空。", 5000);
      }));
  }
}
