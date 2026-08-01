---
aliases:
  - 复习中心
tags:
  - system/review
---

# Review Hub

## Daily review

1. 打开命令面板，运行 Spaced Repetition 的复习命令。
2. 先在卡片内完成自测；辅助插件只显示判定和建议。
3. 最终必须由你点击原生 Again、Hard、Good 或 Easy。
4. 复习结束后再修改不清楚的知识正文；不要手改 `<!--SR:...-->`。

## Recommendation mapping

| 自测结果 | 建议 |
| --- | --- |
| 错误、空白、不完整或显示过答案 | Again |
| 使用未泄露答案的提示后完整正确 | Hard |
| 未用提示且完整正确 | Good |
| Easy | 永不自动建议，由你自行决定 |

## Data boundary

Markdown 保存题目和答案；Spaced Repetition 原生 `<!--SR:!fsrs,...-->` 保存唯一调度状态。这里不保存第二套队列、难度或复习历史。
