---
title: Erudi Open Source
summary: A free desktop app that runs language models on your own machine and answers from your documents.
order: 2
tags: [Open source, Local LLMs, Desktop app]
# TODO(youssef): screenshot. Put it in src/assets/covers/ and uncomment:
# cover: ../../assets/covers/erudi-open-source.png
# coverAlt: Describe the image
doodle: window # shown until there is a cover: cells, pages, window, graph, chip
links:
  - { label: Code, url: "https://github.com/erudi-app/erudi" }
  - { label: Download, url: "https://github.com/erudi-app/erudi/releases" }
---

Erudi Open Source brings Erudi's ideas down to the scale of one computer. It's a free, MIT-licensed app for macOS, Windows, and Linux that downloads open models and runs them locally. Prompts and documents stay on your machine.

## What it does

- **Runs on the hardware you have**: MLX on Apple Silicon, llama.cpp with CUDA on NVIDIA GPUs, and CPU otherwise.
- **Builds a knowledge base from your documents**: attach files to a model, and it searches them before answering and cites the excerpt it used.
- **Tells you what fits**: each model in the catalog shows whether your machine can run it, and how fast.
