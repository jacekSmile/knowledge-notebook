---
aliases:
  - 系统架构
tags:
  - system/architecture
---

# Architecture

## Sources of truth

- Markdown：笔记、题目、答案、单词卡和操作文档。
- Spaced Repetition 原生 SR 注释：唯一 FSRS-6 调度状态。
- Git：版本历史和跨设备合并。
- 浏览器 `localStorage`：只保存 HTML 手册界面与学习进度。

## Device profiles

- `.obsidian`：Windows、Linux、macOS 完整功能配置。
- `.obsidian-mobile`：Android 复习优先配置；Git 由外部 GitSync 显式执行。
- `knowledge-notebook-tools`：移动兼容，不使用 Node.js、Electron 或硬编码桌面路径。

## Build

源代码位于 `.knowledge-notebook-src`。锁定依赖后执行 `npm ci && npm run build && npm test && npm run verify`。运行文件部署到 `.obsidian/plugins/knowledge-notebook-tools` 和 `.obsidian-mobile/plugins/knowledge-notebook-tools`。
