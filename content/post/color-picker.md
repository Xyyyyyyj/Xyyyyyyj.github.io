---
title: "嘉立创星火计划 · 取色器"
date: 2026-06-20
draft: false
pin: true
weight: 2
tags: ["ESP32-S3", "AS7341", "光谱"]
summary: "独立完成外观、结构与嵌入式软件，用光谱传感器和 RAL 色卡完成取色。"
media:
  - type: video
    src: /images/projects/color-picker/1.mp4
  - type: embed
    src: https://www.bilibili.com/video/BV1Bzj46EEvq/
  - type: image
    src: /images/projects/color-picker/1.png
  - type: image
    src: /images/projects/color-picker/2.png
  - type: image
    src: /images/projects/color-picker/3.jpg
  - type: image
    src: /images/projects/color-picker/4.jpg
  - type: image
    src: /images/projects/color-picker/5.png
  - type: image
    src: /images/projects/color-picker/6.jpg
  - type: image
    src: /images/projects/color-picker/7.jpg
---

嘉立创星火计划悬赏项目，2026.06。独立完成外观、结构与嵌入式软件。

- 两颗 CRI 大于 95% 的 LED 按 45° 斜射照明，AS7341 垂直采集八通道光谱
- 基于 ESP32-S3，用 RAL 标准色卡构建数据集，采用查表—预测方案完成取色，兼顾手持便携与 UI 易用
- 结合 3D 打印按键、显示屏与开关，实现单击比对、双击保存色卡，并将功能接入 App

{{< gallery >}}
