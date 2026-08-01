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

## Vocabulary

```dataview
TABLE WITHOUT ID file.link AS "单词", aliases[0] AS "中文", source AS "来源", file.mtime AS "更新"
FROM "03 English/Vocabulary"
SORT file.mtime DESC
LIMIT 50
```

## Grammar

```dataview
TABLE WITHOUT ID file.link AS "语法", aliases[0] AS "中文", file.mtime AS "更新"
FROM "03 English/Grammar"
SORT file.mtime DESC
```

## Reading

```dataview
TABLE WITHOUT ID file.link AS "材料", aliases[0] AS "中文", source AS "来源", file.mtime AS "更新"
FROM "03 English/Reading"
SORT file.mtime DESC
```

## Notes

```dataview
TABLE WITHOUT ID file.link AS "笔记", aliases[0] AS "中文", file.mtime AS "更新"
FROM "03 English/Notes"
SORT file.mtime DESC
```
