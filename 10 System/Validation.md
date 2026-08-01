---
aliases:
  - 验证记录
tags:
  - system/validation
---

# Validation

本文件记录版本 `2.0.0` 的可重复自动验证边界。完整的人工验收步骤见 Vault 根目录中的 `knowledgenotebook完整手册.html`。

## Automated checks

- TypeScript 类型检查、自定义插件构建和单文件离线手册构建：通过。
- 格式化、幂等性、受保护语法、仅调度注释变化和 250 组随机文本：8 项通过。
- 四类机器判题、答案规范化和主观题映射：通过。
- Vault 结构、49 个 JSON 文件、模板路径、Wiki 链接、FSRS-6、`NOTES` 存储、自定义插件移动兼容边界和禁用产物检查：通过。
- Chromium、Firefox、WebKit 和 Android 窄屏浏览器项目：23 项通过，1 项跳过。
- 单文件手册离线资源、搜索、键盘操作、状态持久化、导入导出、恶意状态拒绝、超限拒绝、无 JavaScript、打印和无障碍扫描：已覆盖。

## Explicit limitations

- 当前执行环境没有可启动的 Obsidian 桌面程序，因此没有声称完成 Obsidian 界面内的运行时验收。
- Windows 上的 Playwright WebKit 对本地文件输入存在读文件故障；WebKit 的其余手册测试通过，状态导入测试在 Chromium、Firefox 和 Android 窄屏项目通过。真实 macOS Safari 仍须按手册验收。
- Windows、Linux、macOS 和 Android 真机上的 Obsidian、Git、GitSync、词典下载、发音缓存和多设备冲突演练仍须由实际设备执行。
- 网络词典、翻译、发音和离线词典下载只在用户触发时联网；自动测试不把第三方服务可用性视为已验证事实。

## Release rule

自动测试通过只证明可静态或浏览器自动验证的部分。真机项目在手册验收中心勾选并记录结果以前，始终保持“待验证”状态。
