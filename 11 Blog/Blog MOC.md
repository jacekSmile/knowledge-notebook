---
aliases:
  - 博客输出地图
tags:
  - moc/blog
---

# Blog MOC

博客是知识是否真正可解释、可验证、可复现的最终检验。

```dataview
TABLE status AS "状态", published_url AS "发布地址", file.mtime AS "更新"
FROM "11 Blog"
WHERE file.name != "Blog MOC"
SORT file.mtime DESC
```

- `Drafts`：选题、论证、示例和校验中的文章
- `Published`：已发布文章的本地权威稿和链接
