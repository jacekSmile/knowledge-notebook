---
aliases:
  - 论文研究地图
type: moc
obsidianUIMode: preview
domain: research
tags:
  - moc/research
cssclasses:
  - readonly
---

# Research MOC

## Topics

```dataview
TABLE WITHOUT ID file.link AS "主题", aliases[0] AS "中文", file.mtime AS "更新"
FROM "02 Research/Topics"
SORT file.mtime DESC
```

## Papers

```dataview
TABLE WITHOUT ID file.link AS "论文", aliases[0] AS "中文", year AS "年份", status AS "状态", source AS "来源", file.mtime AS "更新"
FROM "02 Research/Papers"
SORT file.mtime DESC
```

## Open tasks

```dataview
TASK
FROM "02 Research"
WHERE !completed
GROUP BY file.link
```
