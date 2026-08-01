---
type: dashboard
obsidianUIMode: preview
tags: [system]
cssclasses: [dashboard, readonly]
---

## 导航

|                         |                         |                     |
| ----------------------- | ----------------------- | ------------------- |
| [[Programming MOC\|编程]] | [[Research MOC\|研究与论文]] | [[English MOC\|英语]] |
| [[Projects MOC\|项目]]    | [[Reference MOC\|参考资料]] | [[Blog MOC\|博客产出]]  |
| [[复习队列\|复习队列]]          |                         |                     |

## 最近的日志

```dataview
TABLE WITHOUT ID file.link AS 日期, file.mtime AS 最后修改
FROM "08 Journal/Daily"
SORT file.day DESC
LIMIT 5
```

## 收件箱（必须清空）

```dataview
TABLE WITHOUT ID file.link AS 笔记, aliases[0] AS 中文, source_type AS 渠道, created AS 收进来的日子
FROM "00 Inbox"
SORT file.ctime ASC
LIMIT 30
```

## 需要长大的笔记

```dataview
TABLE WITHOUT ID file.link AS 笔记, aliases[0] AS 中文, domain AS 领域, confidence AS 把握
FROM -"06 Templates" AND -"99 Archive"
WHERE status = "seedling"
SORT file.mtime ASC
LIMIT 12
```

## 该复习了

```dataview
TABLE WITHOUT ID file.link AS 笔记, aliases[0] AS 中文, reviewed AS 上次复习, review_interval AS 间隔天数
FROM -"06 Templates" AND -"99 Archive"
WHERE reviewed AND date(reviewed) + dur(review_interval + " days") <= date(today)
SORT reviewed ASC
LIMIT 15
```

## 进行中的项目

```dataview
TABLE WITHOUT ID file.link AS 项目, aliases[0] AS 中文, status AS 状态, deadline AS 截止
FROM "04 Projects"
WHERE type = "project" AND status = "active"
SORT deadline ASC
LIMIT 15
```

## 博客选题池

```dataview
TABLE WITHOUT ID file.link AS 概念, aliases[0] AS 中文, confidence AS 把握
FROM -"06 Templates" AND -"99 Archive" AND -"11 Blog"
WHERE status = "evergreen" AND !blogged
SORT confidence DESC
LIMIT 8
```

## 最近改过的

```dataview
TABLE WITHOUT ID file.link AS 笔记, aliases[0] AS 中文, file.mtime AS 修改时间
FROM -"06 Templates" AND -"99 Archive"
WHERE type != "daily" AND type != "system" AND type != "moc" AND type != "dashboard"
SORT file.mtime DESC
LIMIT 10
```

## 全库未完成待办

```dataview
TASK
FROM -"06 Templates" AND -"99 Archive"
WHERE !completed AND type != "moc"
GROUP BY file.link
LIMIT 30
```
