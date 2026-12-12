---
permalink: /
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

<h1 id="about" class="page__title">About</h1>

重庆大学国家卓越工程师学院机器人工程在读（2024–2028），现居重庆，找嵌入式软件实习。

做过 ESP32 语音与外设、光谱取色、智能车巡线，以及机器人电控和无人车传感器联调。

- 电话：18059378520
- 邮箱：<a href="mailto:20243366@stu.cqu.edu.cn">20243366@stu.cqu.edu.cn</a>
- 简历：<a href="{{ '/files/resume.pdf' | relative_url }}">下载 PDF</a>

<h1 id="projects" class="page__title">Projects</h1>

{% assign projects = site.portfolio | sort: "path" %}
{% for post in projects %}
<h2>{{ post.title }}</h2>
{{ post.content }}
{% endfor %}

<h1 id="experience" class="page__title">Experience</h1>

## 深圳市原理空间科技有限公司

嵌入式开发 · 研发部 · 重庆  
2025.07 — 2026.02

- 基于集成喇叭与麦克风的 ESP32-S3，完成发光魔方的 AI 语音接入，编写魔方与 AI 机器人的联动控制逻辑
- 完成 TTS 模型训练与角色 Skill 接入，实现角色化语音交互
- 独立扩展玩法，覆盖零基础教学、流水灯指引与音效互动

<h1 id="education" class="page__title">Education</h1>

## 重庆大学 · 国家卓越工程师学院

机器人工程 · 本科 · 全日制 · 重庆  
2024.09 — 2028.06

- 主修课程：机器人基础，信号与系统，控制算法，工程原理，工程设计，产品设计
- 课程项目：轮腿机器人，扫描隧道显微镜，户外电源，弹跳机器人
- CET-4、CET-6
