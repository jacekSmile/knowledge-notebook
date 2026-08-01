---
type: moc
obsidianUIMode: preview
cssclasses:
  - readonly
domain: reference
tags:
  - moc
---

## 书

```dataview
TABLE WITHOUT ID file.link AS 书, aliases[0] AS 中文, author AS 作者, status AS 状态, progress AS 进度, rating AS 评分
FROM "05 Reference/Books"
WHERE type = "book"
SORT status ASC, file.mtime DESC
```

## 文档与速查

```dataview
LIST
FROM "05 Reference/Docs"
SORT file.name ASC
```

## 在读

```dataview
LIST
FROM -"06 Templates" AND -"99 Archive"
WHERE type = "book" AND status = "reading"
```
