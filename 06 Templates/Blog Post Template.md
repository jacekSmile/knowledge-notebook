<%* const kn = await tp.user.translate.title(tp); -%>
---
type: blog
aliases: <% kn.aliasYaml %>
status: outline
created: <% tp.date.now("YYYY-MM-DD") %>
published:
slug:
platform:
url:
series:
sources:
tags:
  - blog
---

## 素材来源

- [[ ]]
- [[ ]]

## 一句话摘要

<% tp.file.cursor(1) %>

## 大纲

1. **钩子** —— 从一个具体的问题 / 报错 / 反直觉现象开场，不要从定义开场
2. **为什么现有理解不够** —— 读者当前的心智模型错在哪
3. **核心解释** —— 用自己的话，配最小可运行例子
4. **边界** —— 什么时候不适用（这一节最能体现水平）
5. **结论 + 一句可执行的建议**

## 正文

###

## 代码 / 图表

```

```

## 我踩过的坑

## 参考

-

---

## 发布前检查

- [ ] 每段代码都真的跑过
- [ ] 每个断言要么有出处，要么标明是我的判断
- [ ] 标题能让人在搜索结果里一眼看懂讲什么
- [ ] `slug` / `series` / `platform` 已填
- [ ] 源笔记已标 `blogged: true`
- [ ] 发布后把 `url` 填回来，`status` 改成 `published`
