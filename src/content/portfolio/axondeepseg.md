---
title: AxonDeepSeg contributions
summary: Open-source segmentation of axons and myelin, made to work at any image resolution.
order: 4
tags: [Research, Segmentation, Microscopy]
# TODO(youssef): a nice segmentation visual. Put it in src/assets/covers/ and uncomment:
# cover: ../../assets/covers/axondeepseg.png
# coverAlt: Describe the image
# TODO(youssef): links to your own pull requests or models
links:
  - { label: Code, url: "https://github.com/axondeepseg/axondeepseg" }
---

[AxonDeepSeg](https://github.com/axondeepseg/axondeepseg) is an open-source tool that segments axons and the myelin around them in microscopy images.

Microscopes, labs, and protocols all produce images at different resolutions, and a model trained at one of them can struggle at another. My work is on **resolution-agnostic segmentation**: a generalist model that handles the range.
