<%* const kn = await tp.user.translate.title(tp); -%>
---
type: inbox
aliases: <% kn.aliasYaml %>
source_type:
status: raw
created: <% tp.date.now("YYYY-MM-DD") %>
source:
tags: []
---

## 原始内容

<% tp.file.cursor(1) %>

## 来源渠道

`source_type` 可选值：`video` `blog` `news` `paper` `book` `repo` `ai` `doc`
`course` `podcast` `talk` `practice`

## 我为什么留下它

## 处理去向

- [ ] 删除（已经没有价值）
- [ ] 升级为概念笔记  `01 Programming/Concepts` 或 `02 Research/Topics`
- [ ] 升级为技术文章 / 文档笔记
- [ ] 变成一个行动项，放进今天的日志
