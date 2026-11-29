---
title: AirJelly 2.0
description: 感知上下文的主动式桌面 Agent。我是 2.0 的核心产品经理之一，负责 Agent Context 方向与商业化方案。
year: 2026
category: 产品
type: Product
status: Public product
source: Private source
draft: false
order: 0
specimen: cairn
preview:
  image: project-assets/airjelly-recall-demo.zh.webp
  imageEn: project-assets/airjelly-recall-demo.en.webp
  alt: AirJelly 官网的 Recall 界面演示，展示活动热力图、已连接的 Agent 和召回历史，使用示例数据
  altEn: The AirJelly website's Recall interface example, showing an activity heatmap, connected Agents, and recall history with example data
  caption: AirJelly 官网公开界面演示，使用示例数据。查看日期：2026 年 11 月 29 日。
  captionEn: Public interface example from the AirJelly website, using example data. Viewed on November 29, 2026.
  source: https://www.airjelly.ai/zh-hans
  sourceEn: https://www.airjelly.ai
image: project-assets/airjelly-site.png
imageEn: project-assets/airjelly-site.en.png
imageAlt: AirJelly 官网首屏，标题为“感知上下文的主动式智能体”，下方展示 Codex 调用 AirJelly 的界面
evidenceCaption: AirJelly 官网首屏。截图于 2026 年 10 月 1 日。
problem: 工作信息分散在很多应用里，外部 Agent 拿不到完整的背景，每次都要人重新解释。
contribution: 搭建以 Agent Context 为核心的 2.0 产品体系；提出并推进“为 Agent 整合 Context”方向；负责商业化方案、跨团队协作与上线验收。
current: 2.0 已发布，仍在持续迭代。
brief:
  - label: 场景
    text: 用户的工作散落在聊天、文档、任务和不同的 Agent 会话里，Codex、Claude Code 这类外部 Agent 看不到这些信息。
  - label: 我负责
    text: 2.0 的产品体系与功能规划；为外部 Agent 整合 Context，覆盖组装、排序、访问控制与用户可见性。同时负责商业化方案与落地，包括套餐权益、定价试用、积分规则、支付订阅和存量用户迁移，并推进评审与上线验收。
  - label: 现状
    text: 公司产品，源码不公开。2.0 已发布，仍在迭代。
facts:
  - value: '2'
    label: 个桌面平台：Apple Silicon Mac 和 Windows x64
  - value: 免费
    label: 官网提供免费下载
factsNote: 来自 AirJelly 官网常见问题，截至 2026 年 10 月 1 日。
en:
  description: A context-aware proactive desktop agent. I am one of the core product managers of 2.0, responsible for Agent Context and monetization.
  imageAlt: The AirJelly website's first screen, headlined "Context-Aware Proactive Agent", with a Codex window using AirJelly below it
  evidenceCaption: The first screen of the AirJelly website. Screenshot taken on October 4, 2026.
  brief:
    - label: Situation
      text: A user's work is scattered across chats, documents, tasks, and different agent sessions, and external agents such as Codex and Claude Code cannot see any of it.
    - label: My part
      text: The 2.0 product system and feature planning; bringing Context to external Agents, including composition, ranking, access control, and user visibility. I also own monetization planning and delivery across plans, entitlements, pricing, trials, credits, payments, subscriptions, and existing-user migration, coordinating reviews and release acceptance.
    - label: Status
      text: A company product, source not public. 2.0 has shipped and keeps iterating.
  sections:
    - heading: The problem
      paragraphs:
        - >-
          AirJelly is a context-aware proactive Agent that runs on the desktop. A user's work is scattered across chats, documents, tasks, and separate sessions, while external Agents such as Codex and Claude Code cannot see that background. People have to explain the same context again whenever the work moves.
    - heading: My direction — Context for Agents
      paragraphs:
        - >-
          I proposed bringing Context from different apps, tasks, and sessions together for external Agents, so the model can continue with the information the user has already created.
        - >-
          Turning that direction into a product also meant deciding how Context is assembled and ranked, how scope and Token Budget are controlled, how permissions and multiple instances work, and how users can see what has actually been handed to an Agent.
    - heading: The 2.0 product system
      paragraphs:
        - >-
          I helped shape the 2.0 product system around Agent Context and took part in feature planning and prioritization as the structure converged before release.
    - heading: Monetization — from plan design to release
      paragraphs:
        - >-
          I am responsible for AirJelly's monetization planning and delivery. The work connects plans and entitlements with pricing, trials, credit rules, payments, subscriptions, and existing-user migration. I compare pricing structures and weigh model costs against what users receive, then turn those decisions into product rules and user-facing flows.
        - >-
          I carry the plan through review, cross-team implementation, and release acceptance, keeping the product, design, engineering, and operations teams aligned on the same rules. The work also includes the pricing page and follow-up checks on access to paid features after launch.
    - heading: Current state
      paragraphs:
        - >-
          AirJelly is a company product and its source is private. Version 2.0 has shipped and continues to evolve; the product itself is available on the official website.
  facts:
    - value: '2'
      label: desktop platforms, Apple Silicon Mac and Windows x64
    - value: Free
      label: download offered on the website
  factsNote: From the AirJelly website FAQ, as of October 1, 2026.
links:
  - label: 查看 AirJelly 官网
    url: https://www.airjelly.ai
---
## 问题

AirJelly 是运行在桌面上、感知上下文的主动式 Agent。用户的信息散落在聊天、文档、任务和不同的会话里，Codex、Claude Code 这类外部 Agent 看不到，每次都要人重新交代背景。

## 我负责的方向：为 Agent 整合 Context

我提出的方向是把散落在不同应用、任务和会话里的用户 Context 整合起来，交给外部 Agent，让模型带着完整信息继续工作。落到产品和底层链路上，涉及 Context 的组装、相关性排序、范围与 Token Budget、访问控制、多实例选择，以及用户能看到哪些内容交给了 Agent。

## 2.0 的产品结构

我负责搭建 2.0 以 Agent Context 为核心的产品体系，参与功能规划与优先级，让产品结构在 2.0 发布前收敛下来。

## 商业化：从方案到上线验收

我负责 AirJelly 的商业化方案与落地，把套餐权益、定价与试用、积分规则、支付订阅和存量用户迁移连成一套产品规则。工作包括比较不同产品的定价结构，权衡模型成本与用户获得的权益，再把方案落实到实际使用和付费路径里。

方案形成后，我推进评审、跨团队实施和上线验收，对齐产品、设计、研发与运营的规则口径。官网定价页的表达，以及发版后付费功能的权限检查，也属于这部分工作。

## 现状

公司产品，源码不公开；2.0 已发布，仍在迭代。产品本身请看官网。
