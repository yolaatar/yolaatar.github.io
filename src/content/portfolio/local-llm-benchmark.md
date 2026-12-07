---
title: Local coding-LLM benchmark
summary: Can a lab run its own coding assistant on its own GPUs? I tested it on real research tasks.
order: 5
tags: [LLMs, Benchmark, GPU serving]
doodle: chip # shown until there is a cover: cells, pages, window, graph, chip
links:
  - { label: Code, url: "https://github.com/yolaatar/benchmark-local-llm" }
---

Coding assistants usually mean sending code to someone else's server. This project asks whether a research lab can run its own, for several people at once.

## How it was tested

I served two open models on a lab GPU, Qwen3-Coder-Next 80B and Qwen3.6-27B, and drove them through agentic coding tools. The tasks came from actual research code: a feature, a bug fix, a refactor across five files, a test module, and a code explanation, all in the AxonDeepSeg codebase.

## What came out

The 27B model is the one that stayed in service. It completed the tasks with every test passing, at about 45 tokens per second per user. With eight people on it at once, each kept about 90% of that speed.

The [repository](https://github.com/yolaatar/benchmark-local-llm) has the task definitions, the runners, and the raw results.
