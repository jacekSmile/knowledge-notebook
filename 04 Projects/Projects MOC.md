---
aliases:
  - 项目实践地图
tags:
  - moc/projects
---

# Projects MOC

```dataview
TABLE status AS "状态", next_action AS "下一步", file.mtime AS "更新"
FROM "04 Projects"
WHERE file.name != "Projects MOC"
SORT file.mtime DESC
```

每个项目必须有目标、完成定义、下一步行动、决策记录、验证证据和复盘。
