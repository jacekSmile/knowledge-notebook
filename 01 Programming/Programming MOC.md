---
aliases:
  - 编程知识地图
type: moc
obsidianUIMode: preview
domain: programming
tags:
  - moc/programming
cssclasses:
  - readonly
---

# Programming MOC

## Concepts

```dataview
TABLE WITHOUT ID file.link AS "概念", aliases[0] AS "中文", status AS "状态", file.mtime AS "更新"
FROM "01 Programming/Concepts"
SORT file.mtime DESC
```

## Languages

```dataview
TABLE WITHOUT ID file.link AS "笔记", aliases[0] AS "中文", file.mtime AS "更新"
FROM "01 Programming/Languages"
SORT file.mtime DESC
```

## Tools

```dataview
TABLE WITHOUT ID file.link AS "笔记", aliases[0] AS "中文", source AS "来源", file.mtime AS "更新"
FROM "01 Programming/Tools"
SORT file.mtime DESC
```

## Snippets

```dataview
TABLE WITHOUT ID file.link AS "代码片段", aliases[0] AS "中文", file.mtime AS "更新"
FROM "01 Programming/Snippets"
SORT file.mtime DESC
LIMIT 30
```
