<%* const kn = await tp.user.translate.title(tp); -%>
---
type: project
aliases: <% kn.aliasYaml %>
status: active
created: <% tp.date.now("YYYY-MM-DD") %>
deadline:
stack:
repo:
tags:
  - project
---

## 目标

<% tp.file.cursor(1) %>

## 完成的定义 Definition of Done

- [ ]
- [ ]

## 技术选型与理由

| 选择 | 理由 | 被否决的方案 |
| --- | --- | --- |
| | | |

## 任务

- [ ]
- [ ]

## 进展日志

### <% tp.date.now("YYYY-MM-DD") %>

-

## 本项目沉淀出的知识

- [[ ]]

## 散落在其他笔记里、和本项目有关的待办

```dataview
TASK
FROM [[]]
WHERE !completed
```
