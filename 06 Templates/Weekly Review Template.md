---
type: weekly
tags:
  - journal/weekly
week: <% tp.date.now("gggg-[W]ww") %>
period_start: <% tp.date.weekday("YYYY-MM-DD", 1) %>
period_end: <% tp.date.weekday("YYYY-MM-DD", 7) %>
---

## 1. 本周做了什么

```dataview
TABLE WITHOUT ID file.link AS 笔记, aliases[0] AS 中文, type AS 类型, file.cday AS 创建日
FROM -"06 Templates" AND -"99 Archive"
WHERE file.cday >= date(this.period_start) AND file.cday <= date(this.period_end)
  AND type != "daily" AND type != "weekly"
SORT file.cday ASC
```

## 2. 待处理的收件箱

```dataview
LIST
FROM "00 Inbox"
SORT file.ctime ASC
```

## 3. 本周真正学会了什么

-

## 4. 哪里卡住了

-

## 5. 需要进入复习队列的概念

- [ ]

## 6. 下周三件事

1.
2.
3.

<% tp.file.cursor(1) %>
