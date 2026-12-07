---
title: AxonDeepSeg contributions
summary: Open-source segmentation of axons and myelin, made to work at any image resolution.
order: 4
tags: [Research, Segmentation, Microscopy]
cover: ../../assets/covers/axondeepseg.webp
coverAlt: "Microscope image of axons beside the same image segmented, axons in blue and myelin in red"
# TODO(youssef): links to your own pull requests or models
links:
  - { label: Code, url: "https://github.com/axondeepseg/axondeepseg" }
---

[AxonDeepSeg](https://github.com/axondeepseg/axondeepseg) is an open-source tool that segments axons and the myelin around them in microscopy images.

Microscopes, labs, and protocols all produce images at different resolutions, and a model trained at one of them can struggle at another. My work is on **resolution-agnostic segmentation**: a generalist model that handles the range.
