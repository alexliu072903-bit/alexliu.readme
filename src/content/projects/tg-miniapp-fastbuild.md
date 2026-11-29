---
title: Telegram Mini App Fastbuild
description: 从 Blink Vibe Test 部署提炼的 Telegram Mini App 指南；拆分可运行示例与校验 Webhook 的更新已提交 PR，待合并。
year: 2026
category: Skill
type: Skill
status: Available
source: Open source
draft: false
featured: true
order: 5
specimen: vibe
cover:
  image: project-assets/tg-miniapp-fastbuild-editorial.webp
  alt: 纸飞机沿三个已打勾的服务模块抵达手机的纸拼贴
  altEn: A paper collage of a paper plane passing three checked service modules and reaching a phone
illustration: project-assets/tg-miniapp-fastbuild-mechanism.zh.svg
illustrationEn: project-assets/tg-miniapp-fastbuild-mechanism.en.svg
illustrationAlt: Telegram Mini App Fastbuild 部署机制图：从 Bot、代码、三个 Railway 服务到 Webhook 和公开链接，每一步都有失败点与验证检查
illustrationCaption: 原部署路径的机制说明：Bot、代码、三个服务、Webhook 与公开链接逐步验证。三个服务是 Blink Vibe Test 的结构，不是所有 Mini App 的强制要求。
image: project-assets/tg-miniapp-fastbuild.png
imageAlt: Telegram Mini App Fastbuild 的公开 GitHub 仓库，包含 Skill、双语说明和生产部署经验
evidenceCaption: "公开 GitHub 仓库截图，保留 Blink Vibe Test 英俄双语部署的来源。可运行示例与校验更新见待合并 PR #1。"
problem: Telegram Mini App 的部署要经过 BotFather、Railway、Webhook 和分享链接，每一处都有难以发现的陷阱。
contribution: 把一次生产部署中遇到的问题，整理成覆盖技术栈、失败点和验证步骤的 Agent Skill。
current: "MIT 开源；指南与示例更新已提交 PR #1，待合并。该分支的本地 HTTP 测试与前端构建不代表真实 Bot 或 Railway 部署已通过。"
facts:
  - value: '4'
    label: GitHub stars
  - value: '157'
    label: 小红书介绍笔记的收藏（另有 105 个赞）
reactions:
  - image: project-assets/tg-miniapp-fastbuild-xhs.jpg
    alt: 小红书笔记《没有 AI 项目经历，我开源我的 Skill 给你》的截图，标题、正文以及点赞、收藏、评论数
    caption: 介绍这份 Skill 的小红书笔记，写给想转 AI 产品岗位、但简历上没有 AI 项目的人。截图于 2026 年 10 月 1 日。
factsNote: 数据截至 2026 年 10 月 1 日，来自 GitHub 仓库页和我自己的小红书笔记后台。
brief:
  - label: 场景
    text: 新建、接手或排查 Telegram Mini App，把本地构建、Webhook 和用户打开应用的路径分别检查。
  - label: 来源
    text: 基于 Blink Vibe Test 的英俄双语部署；这是我在 Emotional Byte AI 实习时独立交付的人格测试，原有截图与反馈作为历史记录保留。
  - label: 待合并更新
    text: "PR #1 拆分 backend、frontend 与可选 quiz，加入独立 Webhook secret、监听/注册/ready 状态和测试，并更新 Railway 与链接说明。尚未合并，也未以此分支完成真实 Bot 或 Railway 部署。"
en:
  description: A Telegram Mini App guide extracted from Blink Vibe Test. An update with separated runnable examples and webhook checks is submitted in a pending PR.
  imageAlt: The public Telegram Mini App Fastbuild GitHub repository, with the Skill, bilingual README, and production deployment notes
  evidenceCaption: "Public repository screenshot, preserving the English/Russian Blink Vibe Test deployment provenance. Runnable-example and validation updates are in pending PR #1."
  illustrationAlt: Telegram Mini App Fastbuild deployment diagram showing bot setup, source code, three services, webhook registration, and public-link verification with failure checkpoints
  illustrationCaption: Mechanism illustration of the original deployment through bot, source, three services, webhook, and public-link checks. Three services describe Blink Vibe Test, not a required architecture for every Mini App.
  brief:
    - label: Situation
      text: Create, inherit, or debug a Telegram Mini App, checking the local build, webhook, and app-opening path as separate boundaries.
    - label: Origin
      text: Extracted from the English/Russian deployment of Blink Vibe Test, the personality test I independently delivered during my Emotional Byte AI internship. The original screenshots and reactions remain historical records.
    - label: Pending update
      text: "PR #1 separates backend, frontend, and optional quiz, adds an independent webhook secret and listener/registration/readiness checks, and refreshes Railway and link guidance. It is not merged, and this branch has not established real bot or Railway delivery."
  sections:
    - heading: The problem
      paragraphs:
        - >-
          A Telegram Mini App crosses bot configuration, source code, deployment, webhook registration, and a launch link. A successful local build does not establish that each later boundary works.
    - heading: Where it came from
      paragraphs:
        - >-
          This Skill grew out of Blink Vibe Test, an English/Russian Telegram personality test for which I independently delivered the PRD, full-stack implementation, and three-service Railway deployment during my Emotional Byte AI internship. The product is no longer running.
        - >-
          Starting from an Empty Project and replacing npm ci with npm install were troubleshooting steps in that deployment, including an EBUSY cache conflict. They are historical experience rather than universal rules for current Railway builds. A launch path ending in /app also depends on that actual named app being configured.
    - heading: The update in PR 1
      paragraphs:
        - >-
          The pending branch turns the mixed snippets into a runnable webhook backend, a bilingual frontend, and a separate optional quiz. The backend distinguishes unconfigured listening, registering, registration success/failure, and closure; an independent secret is checked before updates are dispatched. The frontend declares result/loading/error state and the scoring helper restricts tie-breaking to eligible highest scorers.
        - >-
          Main Mini App and named-app links are built separately with encoded start parameters. The guide follows current Railway/Railpack documentation for service roots, absolute config paths, ports, GitHub import, and lockfiles. Fresh, existing, and debugging routes preserve existing repositories instead of reinitializing them.
    - heading: Current state and verification
      paragraphs:
        - >-
          The project is MIT licensed and supports Claude Code, Codex, Cursor, and other Agents that read SKILL.md. PR #1 is pending, not merged into main. Its local HTTP tests use an injected Telegram client, and the frontend is built locally; these checks do not establish real BotFather configuration, Telegram delivery, Railway deployment, or client compatibility.
  facts:
    - value: '4'
      label: GitHub stars
    - value: '157'
      label: saves on my Xiaohongshu introduction post (plus 105 likes)
  reactions:
    - alt: Screenshot of the Xiaohongshu post "No AI project experience? I open-sourced my Skill for you", showing the text and the like, save, and comment counts
      caption: The Xiaohongshu post introducing this Skill, written for people who want to move into AI product roles but have no AI project on their resume. Screenshot taken on October 1, 2026.
  factsNote: Figures as of October 1, 2026, from the GitHub repository page and my own Xiaohongshu post.
  readmeSteps:
    - "Read the main guide and pending PR #1 separately; inspect whether the task concerns a fresh, existing, or failing deployment before changing configuration."
    - In the candidate branch, install the locked backend/frontend dependencies, run the HTTP/pure tests, and build the frontend. Add a database or quiz only when the product needs it.
    - For authorized deployment, check webhook registration and authenticated delivery separately, and choose a BotFather-configured main or named-app link.
readme:
  url: https://github.com/alexliu072903-bit/tg-miniapp-fastbuild
  steps:
    - "分开查看 main 指南与待合并 PR #1，先核对当前是新项目、已有部署还是排错，再改配置。"
    - 候选分支安装锁定的前后端依赖，运行 HTTP/纯函数测试与前端构建；数据库和 quiz 按产品需要添加。
    - 获授权部署时，分别检查注册与鉴权后的投递，并使用 BotFather 已配置的主应用或具名应用链接。
links:
  - label: 查看源码仓库
    labelEn: View source repository
    url: https://github.com/alexliu072903-bit/tg-miniapp-fastbuild
  - label: "查看更新 PR #1（待合并）"
    labelEn: "Review update PR #1 (pending)"
    url: https://github.com/alexliu072903-bit/tg-miniapp-fastbuild/pull/1
---
## 问题

Telegram Mini App 经过 Bot 设置、代码、部署、Webhook 注册和启动链接。前面一步在本地成功，不代表后面的每个边界已经走通。

## 来源

这份 Skill 基于 Blink Vibe Test 的英俄双语部署。Blink Vibe Test 是我在 Emotional Byte AI 实习期间独立完成 PRD、全栈开发和 Railway 三服务部署的人格测试，现已不再运行。

当时从 Empty Project 建服务、用 `npm install` 绕过 `npm ci` 的 `EBUSY` 缓存问题，属于那次部署的排错经验，不能作为今天所有 Railway 构建的硬规则。`/app` 结尾的链接也取决于实际配置了这个名字的应用。

## PR #1 中的更新

待合并分支将混合片段拆为可运行的 Webhook 后端、双语前端和独立的可选 quiz。后端区分未配置监听、注册中、注册成功/失败与关闭，在分发更新前校验独立 secret。前端显式声明 result/loading/error，评分只允许合格最高分候选参与平局处理。

主 Mini App 与具名应用分别构造链接，并编码 start parameter。指南按当前 Railway/Railpack 文档说明服务根目录、绝对配置路径、端口、GitHub 导入和 lockfile；新项目、已有部署与排错分别处理，不重新初始化已有仓库。

## 当前状态与验证

MIT 开源，支持 Claude Code、Codex、Cursor 及其他读取 `SKILL.md` 的 Agent。PR #1 尚未合并到 main。分支中的本地 HTTP 测试注入 Telegram client，并进行前端构建；这些检查不代表真实 BotFather、Telegram 投递、Railway 部署或客户端兼容性已经通过。
