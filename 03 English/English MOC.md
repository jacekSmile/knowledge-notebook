---
type: moc
obsidianUIMode: preview
cssclasses:
  - readonly
domain: english
tags:
  - moc
---

## 学习笔记

```dataview
TABLE WITHOUT ID file.link AS 笔记, aliases[0] AS 中文, skill AS 技能, status AS 状态, file.mtime AS 更新
FROM "03 English/Notes"
WHERE type = "english"
SORT file.mtime DESC
```

## 词汇

```dataview
TABLE WITHOUT ID file.link AS 单词, aliases[0] AS 中文, pos AS 词性, cefr AS 难度, confidence AS 把握, reviewed AS 上次复习
FROM "03 English/Vocabulary"
WHERE type = "word"
SORT confidence ASC, file.ctime DESC
```

### 今天该复习的单词

```dataview
LIST
FROM "03 English/Vocabulary"
WHERE reviewed AND date(reviewed) + dur(review_interval + " days") <= date(today)
SORT reviewed ASC
```

### 还没复习过的新词

```dataview
LIST
FROM "03 English/Vocabulary"
WHERE !reviewed
SORT file.ctime ASC
```

## 阅读材料

```dataview
LIST
FROM "03 English/Reading"
SORT file.mtime DESC
```

## 按技能分组

```dataview
TABLE WITHOUT ID key AS 技能, length(rows) AS 数量
FROM "03 English"
WHERE type = "english"
GROUP BY skill
```
