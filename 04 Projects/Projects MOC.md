---
aliases:
  - 项目实践地图
type: moc
obsidianUIMode: preview
domain: projects
tags:
  - moc/projects
cssclasses:
  - readonly
---

# Projects MOC

## Active

```dataview
TABLE WITHOUT ID file.link AS "项目", aliases[0] AS "中文", next_action AS "下一步", repository AS "仓库", file.mtime AS "更新"
FROM "04 Projects"
WHERE status = "active"
SORT file.mtime DESC
```

## Paused

```dataview
TABLE WITHOUT ID file.link AS "项目", aliases[0] AS "中文", next_action AS "下一步", file.mtime AS "更新"
FROM "04 Projects"
WHERE status = "paused"
SORT file.mtime DESC
```

## Done

```dataview
TABLE WITHOUT ID file.link AS "项目", aliases[0] AS "中文", repository AS "仓库", file.mtime AS "完成时间"
FROM "04 Projects"
WHERE status = "done"
SORT file.mtime DESC
```

## Open tasks

```dataview
TASK
FROM "04 Projects"
WHERE !completed
GROUP BY file.link
```
