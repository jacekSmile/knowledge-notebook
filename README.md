# Knowledge Notebook

[![CI](https://github.com/jacekSmile/knowledge-notebook/actions/workflows/ci.yml/badge.svg)](https://github.com/jacekSmile/knowledge-notebook/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/jacekSmile/knowledge-notebook)](https://github.com/jacekSmile/knowledge-notebook/releases/latest)
[![License: MIT](https://img.shields.io/badge/original%20work-MIT-blue.svg)](LICENSE)

一套可以直接解压使用的 Obsidian 学习笔记系统，面向 Windows、Linux、macOS 和 Android。它把学习记录、检索、客观题自测、FSRS-6 复习、英语查词、项目实践、论文研究、博客输出和 Knowledge Sync 版本管理组织在同一个可维护的 Vault 中。

> 第一次使用不需要 clone 仓库，也不需要安装 Node.js、Rust 或 Git。普通用户只下载 Release 中的 Base ZIP；本仓库源码面向开发、审计和贡献者。

## 5 分钟开始

1. 打开 [最新 Release](https://github.com/jacekSmile/knowledge-notebook/releases/latest)。
2. 下载 `knowledge-notebook-base-v*.zip` 和对应 `.sha256`。
3. 校验 SHA-256，解压后找到同名 Vault 文件夹。
4. 安装并打开 Obsidian，选择“打开本地仓库”，指向该文件夹。
5. 在另一浏览器标签中打开[在线完整手册](https://jaceksmile.github.io/knowledge-notebook/)，按“零基础实操课程”完成首次学习。

Base 已包含固定版本的必要插件、桌面配置和 Android 配置，不包含 `.git`、Knowledge Sync 设备私钥、工作区状态、测试笔记、源码或教学文档。

## 应该下载什么

| 目标 | 下载内容 | 用途 |
|---|---|---|
| 立即开始记笔记 | `knowledge-notebook-base-v*.zip` | 干净、可直接打开的正式 Vault |
| 离线阅读教程 | `knowledge-notebook-manual-v*.html` | 单文件、无外部运行资源的教学与百科手册 |
| 校验下载 | 同名 `.sha256` | 检查文件是否完整、是否被替换 |
| 部署跨设备同步 | [Knowledge Sync Release](https://github.com/jacekSmile/knowledge-sync/releases/latest) | Obsidian 插件和 Linux 服务端 |
| 修改或贡献系统 | 本仓库源码 | 构建插件、手册、Base 与验证工具 |

## Linux 同步服务器

客户端仍然只需要 Obsidian 和 Base。Linux 服务器可用一行命令进入交互式安装与管理；脚本自动识别 x86_64/ARM64、下载对应 Release 并校验 SHA-256：

```bash
curl -fsSL https://raw.githubusercontent.com/jacekSmile/knowledge-sync/main/deploy/knowledge-sync-manager.sh | sudo bash
```

GitHub 下载需要 SOCKS5 时：

```bash
curl --proxy socks5h://127.0.0.1:1080 -fsSL https://raw.githubusercontent.com/jacekSmile/knowledge-sync/main/deploy/knowledge-sync-manager.sh | sudo bash -s -- --proxy socks5h://127.0.0.1:1080
```

安装时只需指定一个受管根目录，例如 `/data/knowledge-sync`。程序会自动在其下建立 root 专属的 `admin/`、只读 `bin/`，以及服务专属的 `config/`、`notebook/`、`state/`；二进制、服务器身份、配置、Git/SQLite/CAS 数据与运行状态全部集中在这里，不需要 bind mount。安装后运行 `sudo knowledge-sync-manager`，可升级、查看状态/日志、启停、修改 DDNS/端口、签发邀请、列出或吊销客户端、查看容量、迁移完整受管根目录与安全卸载。公网 IP 改变但 DDNS 域名不变时无需轮换任何密钥；域名或端口改变时，管理器保留身份并提示同步修改各 Obsidian 客户端地址。

Base 内置的 Knowledge Sync v0.3.1 会把大量文件的内容定义分块、去重并压缩成少量块包上传，按服务器建议的速率自动调节并显示字节进度。大 Vault 的 Commit/Pull 清单也会压缩传输。Pull 时服务器始终是唯一版本权威；满足条件时可同时从服务器和最多两台处于同一版本的在线设备取得已验哈希数据块，设备不可达、返回无效数据或网络不允许直连时逐块自动退回服务器。客户端不需要 Git、SSH、Rust、Node.js、命令行或常驻伴随程序。

共享 Obsidian 配置也属于版本内容：桌面端 `.obsidian/hotkeys.json`、外观、核心/社区插件清单和其他插件设置会在 PC 间同步；`.obsidian-mobile/` 作为 Android 的独立配置层同步。Knowledge Sync 自己的设备私钥/队列、工作区布局、恢复目录和缓存始终排除。Pull 更新配置后按提示重启 Obsidian，使新的快捷键和插件设置生效。

## 文档入口

- [在线完整手册](https://jaceksmile.github.io/knowledge-notebook/)：新手课程、Markdown/Obsidian 语法百科、LaTeX、Mermaid、模板、检索、复习、查词、同步、跨平台、备份、恢复和故障排查。
- [仓库中的离线 HTML](knowledgenotebook完整手册.html)：与 Release 手册同源，可下载后断网使用。
- [Knowledge Sync 快速开始](https://github.com/jacekSmile/knowledge-sync/blob/main/docs/quickstart.md)：部署服务端并连接第一台设备。
- [Knowledge Sync 架构](https://github.com/jacekSmile/knowledge-sync/blob/main/docs/architecture.md)：后台保护、显式版本、Git 存储和冲突处理。
- [贡献说明](CONTRIBUTING.md)与[安全策略](SECURITY.md)：公开报告问题或私下报告漏洞。

## 日常入口

`Ctrl/⌘+Shift+N` 的结构化创建器提供 15 类正式笔记，其中编程 MOC 的“概念、编程语言、工具、代码片段”均有对应类型，会直接写入各自目录并保留完整中文 alias，不需要手工移动文件。

| 操作 | Windows/Linux | macOS | Android |
|---|---|---|---|
| 中文标题创建笔记 | `Ctrl+Shift+N` | `⌘+Shift+N` | 工具栏/命令面板 |
| 打开今日日志 | `Ctrl+Shift+D` | `⌘+Shift+D` | QuickAdd |
| 打开本周复盘 | `Ctrl+Shift+J` | `⌘+Shift+J` | QuickAdd |
| 追加到今日日志 | `Ctrl+Shift+A` | `⌘+Shift+A` | QuickAdd |
| Knowledge Sync 变更中心 | `Ctrl+Shift+G` | `⌘+Shift+G` | 工具栏 |
| 快速查词 | `Ctrl+Shift+K` | `⌘+Shift+K` | 工具栏 |
| 输入框或选区翻译 | `Ctrl+Shift+U` | `⌘+Shift+U` | 命令面板 |
| FSRS 复习 | `Ctrl+Shift+R` | `⌘+Shift+R` | 工具栏 |

这些只是速查入口。笔记格式、题目格式、调度注释、文件命名和恢复操作请以完整手册为唯一规范。

## 仓库与 Release 的边界

- 仓库包含开发源码、GitHub README、测试、工作流和离线手册。
- Release Base 只包含一个正式 Vault 文件夹、运行插件和必要配置；没有外层 README 或说明文档。
- HTML 手册作为独立 Release 资产发布，不放进正式 Vault。
- `.obsidian/plugins/knowledge-sync/data.json` 是设备私钥与未发布状态，始终排除于 Git、Base 和 Release。
- `.trash`、工作区布局、缓存、恢复临时目录和构建产物均不发布。

## 从源码验证

需要 Node.js 20 或更高版本：

```text
cd .knowledge-notebook-src
npm ci
npm run build
npm test
npm run verify
```

生成经过解压回验的 Base：

```powershell
pwsh -File scripts/package-base.ps1 -Version 3.2.1
```

每个版本标签都会由 GitHub Actions 重新构建、验证、打包并发布 ZIP、HTML 与 SHA-256 文件；发布资产不是手工压缩上传的文件。

## 致谢与上游

Knowledge Notebook 建立在 Obsidian 的公开插件 API 和众多社区项目之上。特别感谢 Dataview、Spaced Repetition、QuickAdd、Read Only View、Advanced Tables、Templater、Various Complements、Commander，以及为 Git 工作流提供交互启发的 Obsidian Git。Knowledge Sync 的传输与服务端是独立实现，但明确保留上游启发说明。

完整组件版本、作者、源码和许可证见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。没有这些上游项目，就不会有当前可直接使用的 Base。

## 许可证

本项目原创代码、模板、配置和文档采用 [MIT License](LICENSE)。随 Base 分发的第三方插件不被重新授权，继续适用各自许可证；Base 将许可证放在对应插件目录，完整合集位于仓库的 [LICENSES](LICENSES) 并作为独立 Release 资产发布。Obsidian 应用本身不包含在本仓库中，须从其官方网站另行获取。
