---
type: moc
obsidianUIMode: preview
cssclasses:
  - readonly
domain: programming
tags:
  - moc
---

## 概念 Concepts

```dataview
TABLE WITHOUT ID file.link AS 概念, aliases[0] AS 中文, status AS 状态, confidence AS 把握, file.mtime AS 更新
FROM "01 Programming/Concepts"
WHERE type = "concept"
SORT confidence ASC, file.mtime DESC
```

## 语言 Languages

```dataview
LIST
FROM "01 Programming/Languages"
SORT file.name ASC
```

## 工具与文档 Tools

```dataview
TABLE WITHOUT ID file.link AS 笔记, aliases[0] AS 中文, tool AS 工具, version AS 版本
FROM "01 Programming/Tools"
SORT file.mtime DESC
```

## 代码片段 Snippets

```dataview
LIST
FROM "01 Programming/Snippets"
SORT file.mtime DESC
LIMIT 20
```

## 待读的技术文章

```dataview
LIST
FROM -"06 Templates" AND -"99 Archive"
WHERE type = "article" AND status = "reading"
SORT file.ctime ASC
```
