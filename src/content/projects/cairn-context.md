---
title: Cairn Context
description: 把已确认的项目决定留在自己的仓库；先用已有 Context，否则从索引读相关原文的召回更新已提交 PR，待合并。
year: 2026
category: 开源工具
type: Protocol
status: Available
source: Open source
draft: false
featured: true
order: 3
specimen: cairn
cover:
  image: project-assets/cairn-context-editorial.webp
  alt: 纸拼贴中的老账册、蓝色小笔记本、放大镜和石堆
  altEn: A paper collage of an old ledger, a small blue notebook, a magnifying glass, and a cairn
illustration: project-assets/cairn-context-mechanism.zh.svg
illustrationEn: project-assets/cairn-context-mechanism.en.svg
illustrationAlt: Cairn Context 高层机制说明图：项目决定保存在 Repository，相关 Context 进入新 session，用户纠正保留修订记录
illustrationCaption: 高层关系说明：决定与修订保存在用户自己的仓库，任务读取相关原文。待合并更新以索引到原文为默认路径，L2 brief 仅按需使用；图不表示每次都经过三层。
image: project-assets/cairn-context.png
imageAlt: Cairn Context 的公开 GitHub 仓库截图，展示 Skill、安装器、模板与中英文说明
evidenceCaption: "公开 GitHub 仓库截图。索引优先召回更新见 PR #6，尚未合并；截图不代表本机安装已升级。用户身份、项目状态与决定保存在自己的 Repository 中。"
problem: 新的 Agent session 不知道项目已经决定过什么，容易重复解释，或沿用已经变化的判断。
contribution: 设计决定记忆与按需读取的合同、修订和纠错路径，以及公开 Skill 与私人决定仓库的边界。
current: "开源项目可查看；索引优先召回与 host 接入文档更新已提交 PR #6，待合并。Writer、revision、恢复合同和可选 brief 的新鲜度校验保留，本机安装未在本次更新中升级。"
brief:
  - label: 场景
    text: 切换 Agent 或开新 session 后，要找回当前任务需要的已确认决定，并核对原文的适用范围与历史。
  - label: 更新方案
    text: 已有 Context 足够就直接使用；否则检查索引状态，浏览当前索引或 list，再 get 相关原文。L2 主题 brief 只在有用或明确要求时使用，复用前仍需校验新鲜度。
  - label: 现状与边界
    text: "更新在 PR #6，待合并。索引缺失或过期时只读回退，不自动重建、恢复或升级；空索引或空 brief 不代表没有相关决定。不提供语义检索或自动学习。"
en:
  description: Keep confirmed project decisions in your own repository. An index-first recall update—reuse sufficient Context, otherwise read relevant originals—is in a pending PR.
  imageAlt: A screenshot of the public Cairn Context GitHub repository, showing the Skill, installer, template, and bilingual README
  evidenceCaption: "Public repository screenshot. The index-first recall update is in PR #6 and is not merged; this image does not establish an upgraded local installation. Identity, project state, and decisions stay in the user's own repository."
  illustrationAlt: High-level Cairn Context diagram showing project decisions in a repository, relevant Context entering a session, and corrections retained in revision history
  illustrationCaption: High-level relationships. Decisions and revisions stay in the user's repository, and tasks read relevant originals. The pending update makes index-to-original recall the default, with optional L2 briefs; the image does not mean every task traverses three layers.
  brief:
    - label: Situation
      text: After switching Agents or opening a session, recover the confirmed decisions needed for the task and check their original scope and history.
    - label: Proposed update
      text: Reuse sufficient current Context; otherwise check index status, browse the current index or list, then get relevant originals. A focused L2 brief is used only when useful or requested, and still needs a freshness check before reuse.
    - label: Status and limits
      text: "The update is pending in PR #6. Missing or stale indexes use read-only fallback, without automatic reindexing, recovery, or upgrades. An empty index or brief does not prove that no relevant decision exists. There is no semantic retrieval or automatic learning."
  sections:
    - heading: Why keep decision memory
      paragraphs:
        - >-
          A fresh Agent session does not know why a project has its current shape. Loading the whole history adds noise, while relying on conversation alone lets confirmed decisions disappear. The original decision, its scope, and its revision history need to remain available.
    - heading: The proposed default is index to original
      paragraphs:
        - >-
          PR #6 changes the recall route rather than the writer or durable decision model. The Agent first reuses sufficient evidence already in the current Context. If evidence is missing, it checks index status, browses the current summaries, judges relevance, and opens the related originals with get.
        - >-
          A missing, stale, oversized, or insufficient index falls back to snapshot-aware list pages and exact get. This is read-only navigation: recall does not silently reindex, recover writes, upgrade an installation, or change decisions. Known IDs, conflicts, lifecycle changes, and high-impact verification go directly to the original records.
    - heading: Keep focused briefs optional and verifiable
      paragraphs:
        - >-
          A task-scoped L2 brief remains useful for a narrow or repeated lookup. It is not a prerequisite for ordinary recall. Before reuse, brief-check checks the projection against the current project snapshot; fresh + read_source still requires opening the source, and stale results require rebuilding.
        - >-
          Brief selection uses deterministic literal matches on decision IDs, titles, conclusions, and scopes. An empty candidate set does not establish that no relevant decision exists. The Agent still judges relevance and returns to index/list/get when needed.
    - heading: Preserve decisions and their history
      paragraphs:
        - >-
          Explicit user intent is required for durable decisions. The existing create, supersede, revoke, and correct lifecycle, expected-revision checks, and interrupted-write recovery contract remain in place. The user's repository remains the durable source of truth; there is no semantic retrieval, automatic learning, or background Hot Context service.
    - heading: Pending update and installation boundary
      paragraphs:
        - >-
          The index-first route and host-connection documentation are submitted in PR #6 and are not merged into main. Updating a public checkout does not update an installed Skill or a private decision repository. This work has not upgraded the local installation.
  readmeSteps:
    - "Read the main README and pending PR #6 separately. Existing installations inspect status and an upgrade dry run before choosing any installation changes."
    - Under the proposed route, reuse sufficient current Context; otherwise check index status and follow index/list to relevant originals with get.
    - Use a focused brief only when useful or requested, check freshness before reuse, and preserve explicit confirmation and revision rules for writes.
readme:
  url: https://github.com/alexliu072903-bit/cairn-context#install
  steps:
    - "分开查看 main README 与待合并 PR #6；已有安装先检查 status 和 upgrade --dry-run，再决定是否改动安装。"
    - 按更新方案，当前 Context 足够就直接使用，否则检查索引状态，经索引或 list 找到相关原文并 get。
    - 主题 brief 只在需要时使用，复用前校验新鲜度；写入仍遵守明确确认与 revision 合同。
links:
  - label: 查看源码仓库
    labelEn: View source repository
    url: https://github.com/alexliu072903-bit/cairn-context
  - label: "查看更新 PR #6（待合并）"
    labelEn: "Review update PR #6 (pending)"
    url: https://github.com/alexliu072903-bit/cairn-context/pull/6
---
## 为什么要保留决定记忆

新开的 Agent session 不知道项目为什么形成今天的结构。把全部历史塞进 Prompt 会带来噪音，只靠对话又会让已经确认的决定丢失。原始决定、适用范围与修订历史，需要有持续可读的来源。

## 更新方案：默认从索引读到原文

PR #6 调整召回路由，保留现有 Writer 与长期决定模型。Agent 先复用当前 Context 中已经充分的依据；缺少背景时，检查索引状态，浏览当前摘要，判断相关性，再用 `get` 打开相关原文。

索引缺失、过期、过大或不足以支撑判断时，使用带 snapshot 的 `list` 分页和准确的 `get`。这条导航路径只读，不自动重建索引、恢复写入、升级安装或改动决定。已知 ID、冲突、生命周期变更和高影响核对直接读取原记录。

## 主题 brief 保持可选和可校验

限定主题或重复查同一小范围时，可以按需使用 L2 brief；它不是普通召回的前置步骤。复用前仍由 `brief-check` 校验项目快照；`fresh + read_source` 仍需打开来源，过期则重新生成。

brief 根据决定 ID、标题、结论和范围做确定性词面匹配。空候选不代表没有相关决定；相关性仍由 Agent 判断，不足时回到索引、`list/get`。

## 决定与历史仍然保留

长期决定仍需要用户明确意图。现有 `create`、`supersede`、`revoke`、`correct` 生命周期、预期 revision 校验和中断写入恢复合同保持。用户的仓库是长期事实来源；不提供语义检索、自动学习或常驻 Hot Context 服务。

## 待合并更新与安装边界

索引优先路由与 host 接入文档更新已提交 PR #6，尚未合并到 main。更新公共源码不会自动更新已安装 Skill 或私人决定仓库；本次工作没有升级本机安装。
