---
type: daily
tags:
  - journal/daily
mood:
energy:
---

## 今日重点 Focus

- [ ]

## 速记 Capture

## 学习记录 Learning

### 编程

### 英语

### 论文 / 研究

## 关键思考 Insight

## 未解决问题 Open Questions

- [ ]

## 下一步行动 Next Actions

- [ ]

---

## 今天新建的笔记

```dataview
LIST
FROM -"06 Templates" AND -"99 Archive"
WHERE file.cday = this.file.day AND file.path != this.file.path
SORT file.ctime ASC
```

## 今天修改过的笔记

```dataview
LIST
FROM -"06 Templates" AND -"99 Archive"
WHERE file.mday = this.file.day AND file.cday != this.file.day
SORT file.mtime DESC
LIMIT 15
```
