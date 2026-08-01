---
type: moc
obsidianUIMode: preview
cssclasses:
  - readonly
domain: blog
tags:
  - moc
---

## 选题池

```dataview
TABLE WITHOUT ID file.link AS 概念, aliases[0] AS 中文, domain AS 领域, confidence AS 把握, reviewed AS 上次复习
FROM -"06 Templates" AND -"99 Archive" AND -"11 Blog"
WHERE status = "evergreen" AND !blogged
SORT confidence DESC, reviewed ASC
LIMIT 20
```

## 踩坑最多的文档笔记

```dataview
TABLE WITHOUT ID file.link AS 笔记, aliases[0] AS 中文, tool AS 工具
FROM "01 Programming/Tools" AND -"06 Templates"
WHERE !blogged
SORT file.mtime DESC
LIMIT 10
```

## 进行中

```dataview
TABLE WITHOUT ID file.link AS 文章, aliases[0] AS 中文, status AS 阶段, series AS 系列, created AS 起草日
FROM "11 Blog"
WHERE type = "blog" AND status != "published"
SORT created ASC
```

## 已发布

```dataview
TABLE WITHOUT ID file.link AS 文章, aliases[0] AS 中文, published AS 发布日, platform AS 平台, series AS 系列
FROM "11 Blog"
WHERE type = "blog" AND status = "published"
SORT published DESC
```

## 按系列

```dataview
TABLE WITHOUT ID key AS 系列, length(rows) AS 篇数
FROM "11 Blog"
WHERE type = "blog" AND series
GROUP BY series
```

## 发布前的待办

```dataview
TASK
FROM "11 Blog"
WHERE !completed AND type != "moc"
GROUP BY file.link
```

## 作品清单

```dataview
TABLE WITHOUT ID file.link AS 文章, aliases[0] AS 中文, series AS 主题, url AS 链接
FROM "11 Blog"
WHERE type = "blog" AND status = "published"
SORT series ASC, published DESC
```
