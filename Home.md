---
aliases:
  - 知识库主页
type: dashboard
obsidianUIMode: preview
tags:
  - system/home
cssclasses:
  - dashboard
  - readonly
---

# Knowledge Notebook

## Navigation

- [[Programming MOC|编程]]
- [[Research MOC|论文研究]]
- [[English MOC|英语]]
- [[Projects MOC|项目]]
- [[Reference MOC|参考资料]]
- [[Blog MOC|博客输出]]
- [[Review Hub|复习]]

## Recent journal

```dataview
TABLE WITHOUT ID file.link AS "日期", file.mtime AS "最后修改"
FROM "08 Journal/Daily"
SORT file.name DESC
LIMIT 5
```

## Inbox

```dataview
TABLE WITHOUT ID file.link AS "笔记", aliases[0] AS "中文", source AS "来源", created AS "创建日期"
FROM "00 Inbox"
SORT file.ctime ASC
LIMIT 30
```

## Active projects

```dataview
TABLE WITHOUT ID file.link AS "项目", aliases[0] AS "中文", next_action AS "下一步", file.mtime AS "更新"
FROM "04 Projects"
WHERE status = "active"
SORT file.mtime DESC
LIMIT 15
```

## Blog drafts

```dataview
TABLE WITHOUT ID file.link AS "文章", aliases[0] AS "中文", file.mtime AS "更新"
FROM "11 Blog/Drafts"
SORT file.mtime DESC
LIMIT 15
```

## Recently modified

```dataview
TABLE WITHOUT ID file.link AS "笔记", aliases[0] AS "中文", file.mtime AS "修改时间"
FROM -"06 Templates" AND -"99 Archive"
WHERE file.name != "Home"
  AND type != "moc"
  AND type != "dashboard"
  AND type != "system"
SORT file.mtime DESC
LIMIT 20
```
