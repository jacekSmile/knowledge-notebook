---
aliases:
  - 参考资料地图
type: moc
obsidianUIMode: preview
domain: reference
tags:
  - moc/reference
cssclasses:
  - readonly
---

# Reference MOC

## Books

```dataview
TABLE WITHOUT ID file.link AS "书", aliases[0] AS "中文", authors AS "作者", status AS "状态", source AS "来源", file.mtime AS "更新"
FROM "05 Reference/Books"
SORT file.mtime DESC
```

## Documentation

```dataview
TABLE WITHOUT ID file.link AS "文档", aliases[0] AS "中文", version AS "版本", source AS "来源", file.mtime AS "更新"
FROM "05 Reference/Docs"
SORT file.mtime DESC
```
