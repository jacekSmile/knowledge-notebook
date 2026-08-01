---
type: moc
obsidianUIMode: preview
cssclasses:
  - readonly
domain: research
tags:
  - moc
---

## 当前研究主题

```dataview
LIST
FROM "02 Research/Topics"
SORT file.mtime DESC
```

## 论文库

```dataview
TABLE WITHOUT ID file.link AS 论文, aliases[0] AS 中文, year AS 年份, venue AS 会议, status AS 阶段, rating AS 评分
FROM "02 Research/Papers"
WHERE type = "paper"
SORT year DESC, file.ctime DESC
```

## 按阅读阶段

### 只扫过（skimmed）

```dataview
LIST
FROM -"06 Templates" AND -"99 Archive"
WHERE type = "paper" AND status = "skimmed"
SORT file.ctime ASC
```

### 精读完（read）

```dataview
LIST
FROM -"06 Templates" AND -"99 Archive"
WHERE type = "paper" AND status = "read"
SORT file.mtime DESC
```

### 复现过（reproduced）

```dataview
LIST
FROM -"06 Templates" AND -"99 Archive"
WHERE type = "paper" AND status = "reproduced"
```

## 待追的参考文献

```dataview
TASK
FROM "02 Research"
WHERE !completed AND type != "moc"
```
