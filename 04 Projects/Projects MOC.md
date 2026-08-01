---
type: moc
obsidianUIMode: preview
cssclasses:
  - readonly
domain: projects
tags:
  - moc
---

## 进行中

```dataview
TABLE WITHOUT ID file.link AS 项目, aliases[0] AS 中文, deadline AS 截止, stack AS 技术栈
FROM "04 Projects"
WHERE type = "project" AND status = "active"
SORT deadline ASC
```

## 暂停

```dataview
LIST
FROM "04 Projects"
WHERE type = "project" AND status = "paused"
```

## 已完成

```dataview
TABLE WITHOUT ID file.link AS 项目, aliases[0] AS 中文, file.mtime AS 收尾时间
FROM "04 Projects"
WHERE type = "project" AND status = "done"
SORT file.mtime DESC
```

## 所有项目的未完成任务

```dataview
TASK
FROM "04 Projects"
WHERE !completed AND type != "moc"
GROUP BY file.link
```
