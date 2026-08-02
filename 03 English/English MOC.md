---
aliases:
  - 英语学习地图
type: moc
obsidianUIMode: preview
domain: english
tags:
  - moc/english
cssclasses:
  - readonly
---

# English MOC

## 词汇

```dataview
TABLE WITHOUT ID file.link AS "单词", aliases[0] AS "中文", source AS "来源", file.mtime AS "更新"
FROM "03 English/Vocabulary"
SORT file.mtime DESC
LIMIT 50
```

## 语法

```dataview
TABLE WITHOUT ID file.link AS "语法", aliases[0] AS "中文", file.mtime AS "更新"
FROM "03 English/Grammar"
SORT file.mtime DESC
```

## 阅读

```dataview
TABLE WITHOUT ID file.link AS "材料", aliases[0] AS "中文", source AS "来源", file.mtime AS "更新"
FROM "03 English/Reading"
SORT file.mtime DESC
```

## 学习笔记

```dataview
TABLE WITHOUT ID file.link AS "笔记", aliases[0] AS "中文", file.mtime AS "更新"
FROM "03 English/Notes"
SORT file.mtime DESC
```
