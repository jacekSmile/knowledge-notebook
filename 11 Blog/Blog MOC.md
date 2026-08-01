---
aliases:
  - 博客输出地图
type: moc
obsidianUIMode: preview
domain: blog
tags:
  - moc/blog
cssclasses:
  - readonly
---

# Blog MOC

## Drafts

```dataview
TABLE WITHOUT ID file.link AS "文章", aliases[0] AS "中文", status AS "状态", published_url AS "发布地址", file.mtime AS "更新"
FROM "11 Blog/Drafts"
SORT file.mtime DESC
```

## Published

```dataview
TABLE WITHOUT ID file.link AS "文章", aliases[0] AS "中文", published_url AS "发布地址", file.mtime AS "更新"
FROM "11 Blog/Published"
SORT file.mtime DESC
```
