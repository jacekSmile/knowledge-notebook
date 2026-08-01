---
aliases:
  - 备份与恢复
tags:
  - system/recovery
---

# Recovery

1. 停止 Obsidian 和 GitSync 写入。
2. 复制整个 Vault 到 Vault 外的目录。
3. 用 Git 检查当前分支、状态和最近提交。
4. 普通误改优先用 Git 恢复单个文件；自动格式化误改可运行 Knowledge Notebook Tools 的“恢复当前笔记的最近格式化快照”。
5. SR 冲突必须同时核对卡片正文与相邻 `<!--SR:!fsrs,...-->`，不得盲选 ours 或 theirs。
6. 严重损坏时把 Base ZIP 解压到新目录，以新 Vault 打开，再从 Git 或备份选择性恢复正式笔记。

恢复快照属于设备缓存，不进入 Git，也不能替代完整备份。
