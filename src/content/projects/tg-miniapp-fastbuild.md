---
title: Telegram Mini App Fastbuild
description: 我独立交付了英俄双语小程序 Blink Vibe Test，并把部署经验整理成开源 Skill 和可运行的示例。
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
evidenceCaption: GitHub 仓库在 2026 年 10 月 1 日有 4 颗星。最新示例和部署步骤见 README。
problem: Telegram Mini App 的部署要经过 BotFather、Railway、Webhook 和分享链接，每一处都有难以发现的陷阱。
contribution: 把一次生产部署中遇到的问题，整理成覆盖技术栈、失败点和验证步骤的 Agent Skill。
current: "MIT 开源，提供独立 backend/frontend、可选 quiz、Webhook secret 与 ready 校验，以及当前 Railway 和 Mini App 链接指南。"
xiaohongshu:
  capturedOn: '2026-10-01'
  posts:
    - image: project-assets/tg-miniapp-fastbuild-xhs.jpg
      likes: 105
      saves: 157
      alt: 小红书笔记《没有 AI 项目经历，我开源我的 Skill 给你》，105 赞、157 收藏。
      altEn: My post introducing the Skill, with 105 likes and 157 saves.
      caption: 我把这份部署指南分享给想做第一个 AI 项目的人。
      captionEn: I shared the guide with people starting their first AI project.
brief:
  - label: 场景
    text: 新建、接手或排查 Telegram Mini App，把本地构建、Webhook 和用户打开应用的路径分别检查。
  - label: 来源
    text: 基于 Blink Vibe Test 的英俄双语部署；这是我在 Emotional Byte AI 实习时独立交付的人格测试，原小程序已停运，部署指南与示例仍可使用。
  - label: 做法
    text: "backend、frontend 与可选 quiz 分开；独立 Webhook secret 在处理更新前校验，监听、注册与 ready 分别检查，主 Mini App 与具名应用使用各自的官方入口。"
en:
  description: I shipped Blink Vibe Test in English and Russian, then open-sourced the deployment guide and a working example.
  imageAlt: The public Telegram Mini App Fastbuild GitHub repository, with the Skill, bilingual README, and production deployment notes
  evidenceCaption: The repository had 4 GitHub stars on October 1, 2026. See the README for the latest examples and deployment steps.
  illustrationAlt: Telegram Mini App Fastbuild deployment diagram showing bot setup, source code, three services, webhook registration, and public-link verification with failure checkpoints
  illustrationCaption: Mechanism illustration of the original deployment through bot, source, three services, webhook, and public-link checks. Three services describe Blink Vibe Test, not a required architecture for every Mini App.
  brief:
    - label: Situation
      text: Create, inherit, or debug a Telegram Mini App, checking the local build, webhook, and app-opening path as separate boundaries.
    - label: Origin
      text: Extracted from the English/Russian deployment of Blink Vibe Test, the personality test I independently delivered during my Emotional Byte AI internship. The original app has closed. The guide and examples are still available.
    - label: Approach
      text: "Backend, frontend, and optional quiz are separate. An independent webhook secret is checked before dispatch; listening, registration, and readiness are checked separately. Main and named Mini Apps use their respective official entry points."
  sections:
    - heading: The problem
      paragraphs:
        - >-
          A Telegram Mini App crosses bot configuration, source code, deployment, webhook registration, and a launch link. The guide separates build, registration, authenticated delivery, and app-opening checks.
    - heading: Where it came from
      paragraphs:
        - >-
          This Skill grew out of Blink Vibe Test, an English/Russian Telegram personality test for which I independently delivered the PRD, full-stack implementation, and three-service Railway deployment during my Emotional Byte AI internship. The product is no longer running.
        - >-
          Starting from an Empty Project and replacing npm ci with npm install were troubleshooting steps in that deployment, including an EBUSY cache conflict. They are historical experience rather than universal rules for current Railway builds. A launch path ending in /app also depends on that actual named app being configured.
    - heading: Runnable examples and deployment checks
      paragraphs:
        - >-
          The guide includes a runnable webhook backend, a bilingual frontend, and a separate optional quiz. The backend distinguishes unconfigured listening, registering, registration success/failure, and closure; an independent secret is checked before updates are dispatched. The frontend declares result/loading/error state and the scoring helper restricts tie-breaking to eligible highest scorers.
        - >-
          Main Mini App and named-app links are built separately with encoded start parameters. The guide follows current Railway/Railpack documentation for service roots, absolute config paths, ports, GitHub import, and lockfiles. Fresh, existing, and debugging routes preserve existing repositories instead of reinitializing them.
    - heading: Current state and verification
      paragraphs:
        - >-
          The MIT-licensed update is merged into main and supports Claude Code, Codex, Cursor, and other Agents that read SKILL.md. Node tests and the frontend production build pass in CI. HTTP tests use an injected Telegram client; real BotFather configuration, Telegram delivery, Railway deployment, and client compatibility have not been verified by this update.
  readmeSteps:
    - "Read the main guide and inspect whether the task concerns a fresh, existing, or failing deployment before changing configuration."
    - Install the locked backend/frontend dependencies, run the HTTP/pure tests, and build the frontend. Add a database or quiz only when the product needs it.
    - For authorized deployment, check webhook registration and authenticated delivery separately, and choose a BotFather-configured main or named-app link.
readme:
  url: https://github.com/alexliu072903-bit/tg-miniapp-fastbuild
  steps:
    - "读取 main 指南，先核对当前是新项目、已有部署还是排错，再改配置。"
    - 安装锁定的前后端依赖，运行 HTTP/纯函数测试与前端构建；数据库和 quiz 按产品需要添加。
    - 获授权部署时，分别检查注册与鉴权后的投递，并使用 BotFather 已配置的主应用或具名应用链接。
links:
  - label: 源码与运行示例
    labelEn: Code and example
    url: https://github.com/alexliu072903-bit/tg-miniapp-fastbuild#run-and-verify-locally
  - label: "更新 PR #1"
    labelEn: "PR #1"
    url: https://github.com/alexliu072903-bit/tg-miniapp-fastbuild/pull/1
---
## 问题

Telegram Mini App 经过 Bot 设置、代码、部署、Webhook 注册和启动链接。指南将构建、注册、鉴权投递与客户端打开分开检查。

## 来源

这份 Skill 基于 Blink Vibe Test 的英俄双语部署。Blink Vibe Test 是我在 Emotional Byte AI 实习期间独立完成 PRD、全栈开发和 Railway 三服务部署的人格测试，现已不再运行。

当时从 Empty Project 建服务、用 `npm install` 绕过 `npm ci` 的 `EBUSY` 缓存问题，属于那次部署的排错经验，不能作为今天所有 Railway 构建的硬规则。`/app` 结尾的链接也取决于实际配置了这个名字的应用。

## 可运行示例与部署检查

指南包含可运行的 Webhook 后端、双语前端和独立的可选 quiz。后端区分未配置监听、注册中、注册成功/失败与关闭，在分发更新前校验独立 secret。前端显式声明 result/loading/error，评分只允许合格最高分候选参与平局处理。

主 Mini App 与具名应用分别构造链接，并编码 start parameter。指南按当前 Railway/Railpack 文档说明服务根目录、绝对配置路径、端口、GitHub 导入和 lockfile；新项目、已有部署与排错分别处理，不重新初始化已有仓库。

## 当前状态与验证

MIT 开源更新已合并到 main，支持 Claude Code、Codex、Cursor 及其他读取 `SKILL.md` 的 Agent。Node 测试与前端生产构建通过 CI；HTTP 测试注入 Telegram client，本次更新没有验证真实 BotFather、Telegram 投递、Railway 部署或客户端兼容性。
