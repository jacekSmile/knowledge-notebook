<%* const kn = await tp.user.translate.title(tp); -%>
---
type: source
source_type: ai
aliases: <% kn.aliasYaml %>
status: raw
created: <% tp.date.now("YYYY-MM-DD") %>
model:
topic:
verified: false
tags:
  - source/ai
---

## 我问了什么

<% tp.file.cursor(1) %>

## AI 说了什么（原样，允许粘贴）

## 我不懂 / 觉得可疑的地方

| AI 的说法 | 我的疑问 | 查证结果 |
| --- | --- | --- |
| | | |

## 我自己动手验证了什么

```

```

结论：

## 我回头怎么追问的

## 提炼出的概念笔记

- [[ ]]

## 处理

- [ ] 已提炼完，可以归档或删除本篇
