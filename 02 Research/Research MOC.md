---
aliases:
  - 论文研究地图
tags:
  - moc/research
---

# Research MOC

- `Papers`：每篇论文一份结构化笔记
- `Topics`：跨论文的问题、证据与结论

```dataview
TABLE status AS "状态", source AS "来源", file.mtime AS "更新"
FROM "02 Research/Papers"
SORT file.mtime DESC
```

研究顺序：提出问题 → 记录来源 → 区分原文与自己的判断 → 复现实验 → 跨论文综合 → 输出。
