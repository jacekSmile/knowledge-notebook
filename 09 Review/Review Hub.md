---
aliases:
  - 复习中心
type: moc
obsidianUIMode: preview
tags:
  - system/review
cssclasses:
  - readonly
---

# Review Hub

## Card sources

```dataview
TABLE WITHOUT ID file.link AS "笔记", aliases[0] AS "中文", file.mtime AS "更新"
FROM #flashcards AND -"06 Templates" AND -"99 Archive"
SORT file.mtime DESC
```
