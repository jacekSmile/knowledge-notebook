---
aliases:
  - 客观题模板
tags:
  - template/quiz
---

# Objective quiz blocks

```kn-quiz
type: single
question: Which option is correct?
options:
  - A
  - B
  - C
answer: B
hint: A non-revealing hint.
explanation: Why B is correct.
```

Use `true-false` with one boolean `answer`, `single` with one string `answer`, `multiple` with a string list `answers`, or `text` with an exact `answer`. The following separator makes the surrounding block a native multiline SRS card:

?

Reference answer retained in Markdown.
