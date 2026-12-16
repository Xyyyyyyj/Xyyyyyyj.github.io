---
title: "智能车 · 走马观碑"
date: 2026-06-01
draft: false
pin: true
weight: 1
tags: ["LS2K300", "IMU", "IPM"]
summary: "西部赛区二等奖。负责竞速与识别绕行赛道的嵌入式软件，用 IPM、单边半偏和 IMU 改善巡线、绕行和坡道跟踪。"
media:
  - type: video
    src: /images/projects/smart-car/1.mp4
  - type: image
    src: /images/projects/smart-car/1.jpg
  - type: image
    src: /images/projects/smart-car/2.png
---

西部赛区二等奖（第 15 名）。2026.03 — 2026.06，嵌入式软件，走马观碑赛道。

- 负责走马观碑竞速与识别绕行赛道的嵌入式软件，基于上海交通大学开源迷宫搜线算法，引入 IPM 逆透视与单边赛道半偏策略，提升巡线速度与稳定性
- 基于 LS2K300 开发板，利用 IMU 引入绕行 D 项阻尼，抑制绕行结束后的中线跟踪抖动
- 利用 IMU 俯仰角对 IPM 做多维映射，改善坡道场景下的中线跟踪

{{< gallery >}}
