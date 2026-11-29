---
title: Cairn Context
description: 把已确认的项目决定留在自己的仓库；新 Agent 会话按需读取，并先校验短期 Context 是否过期。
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
illustrationCaption: 高层机制说明图：决定保存在用户自己的仓库，任务按需读取，变化与纠正保留历史。具体读取与校验规则见当前 README。
image: project-assets/cairn-context.png
imageAlt: Cairn Context 的公开 GitHub 仓库截图，展示 Skill、安装器、模板与中英文说明
evidenceCaption: 公开 GitHub 仓库截图。当前路由、三层 Context 与校验合同以链接中的 README 和源码为准；用户的身份、项目状态和决定保存在自己的 Repository 中。
problem: 新的 Agent session 不知道项目已经决定过什么，容易重复解释，或沿用已经变化的判断。
contribution: 设计决定记忆与按需读取的合同、修订和纠错路径，以及公开 Skill 与私人决定仓库的边界。
current: 公开仓库现提供按需 Skill 路由、三层 Context 和 brief 新鲜度校验；焦点筛选采用确定性词面匹配，没有语义检索、自动学习或常驻 Hot Context 服务。
brief:
  - label: 场景
    text: 切换 Agent 或开新 session 后，要找回当前任务需要的已确认决定，也要知道手头的短期 Context 是否仍然有效。
  - label: 做法
    text: 先用当前 Context（L1）；不足时检查 host 持有的任务 brief（L2），需要完整证据时读取仓库原记录（L3）。短期 brief 复用前先校验项目快照。
  - label: 边界
    text: 候选按决定 ID、标题、结论和范围做词面匹配，由 Agent 判断相关性；空结果不代表没有相关决定。不提供语义检索、自动学习或常驻 Hot Context 服务。
en:
  description: Keep confirmed project decisions in your own repository. A new Agent session reads them as needed and checks whether its temporary Context is still current.
  imageAlt: A screenshot of the public Cairn Context GitHub repository, showing the Skill, installer, template, and bilingual README
  evidenceCaption: Public repository screenshot. The linked README and source define the current routing, three Context layers, and validation contracts; identity, project state, and decisions remain in the user's own repository.
  illustrationAlt: High-level Cairn Context mechanism diagram showing project decisions in a repository, relevant Context entering a new session, and user corrections retained in revision history
  illustrationCaption: High-level mechanism illustration. Decisions stay in the user's repository, tasks read them as needed, and changes and corrections preserve history. The current README defines the detailed read and validation rules.
  brief:
    - label: Situation
      text: After switching Agents or opening a session, recover the confirmed decisions needed for the task and check whether the temporary Context you already have is still valid.
    - label: Approach
      text: Use current Context (L1) first; when needed, check a host-held task brief (L2), then open the original repository record (L3) for full evidence. Check the project snapshot before reusing a temporary brief.
    - label: Boundaries
      text: Candidates use literal matches on decision IDs, titles, conclusions, and scopes; the Agent judges relevance. An empty result does not mean no relevant decision exists. There is no semantic retrieval, automatic learning, or background Hot Context service.
  sections:
    - heading: Why keep decision memory
      paragraphs:
        - >-
          A fresh Agent session does not know why a project has its current shape. Loading the whole history adds noise, while relying on the conversation alone lets confirmed decisions disappear. A short summary can also fall out of date when the underlying decision changes.
    - heading: Separate the task, the temporary brief, and the original record
      paragraphs:
        - >-
          The public Skill is a compact router. It loads focused recall, record, operations, or access contracts when the task needs them, keeping the entry small while preserving the detailed rules.
        - >-
          L1 is the host Agent's current task, input, and evidence already loaded. If that is sufficient, the Agent continues. L2 is a short-lived, task-scoped candidate brief held by the host. L3 is the user's repository and the sole durable source of truth for original decisions, revisions, and corrections.
        - >-
          When the brief is insufficient, stale, truncated, or conflicted, the Agent opens the exact L3 record. A known decision ID or a lifecycle change goes directly to L3.
    - heading: Check the brief before reuse
      paragraphs:
        - >-
          The brief command selects a bounded set of candidates; brief-check verifies that projection against the current project snapshot. A fresh result may allow use_brief or require read_source for full evidence. A stale result requires rebuild. A project decision change invalidates that project's existing briefs.
        - >-
          Selection is deterministic literal matching over decision IDs, titles, conclusions, and scopes. It is not embedding-based or semantic ranking, and an empty brief does not establish that no relevant decision exists. The Agent still judges applicability and when the original source is needed.
    - heading: Preserve changes and corrections
      paragraphs:
        - >-
          Explicit user intent is required for a durable decision. The repository supports create, supersede, revoke, and correct while keeping original records and revision history. Writes check expected revisions, and interrupted operations can use the documented recovery path.
    - heading: Current public version and limits
      paragraphs:
        - >-
          These capabilities describe the current public repository. Updating its checkout does not update an installed Skill or a private decision repository. Existing installations should inspect status and an upgrade dry run before choosing what to upgrade.
        - >-
          Cairn does not provide semantic retrieval, automatic learning, or a background Hot Context service. L2 remains a host-held projection; L3 remains durable truth.
  readmeSteps:
    - Clone the public repository and run the installer for Claude Code, Codex, or another skills directory, creating a separate private decision repository.
    - Use current task evidence first. When needed, generate a brief, check its freshness, and open the exact original record when the result requires it.
    - For an existing installation, inspect status and upgrade --dry-run before upgrading. A public checkout update does not automatically change the installed Skill or private repository.
readme:
  url: https://github.com/alexliu072903-bit/cairn-context#install
  steps:
    - Clone 公开仓库，按 Claude Code、Codex 或其他 skills 目录运行安装器，同时建立独立的私人决定仓库。
    - 优先使用当前任务已有证据；需要时生成 brief、校验新鲜度，并按结果读取原始决定。
    - 已有安装先检查 status 与 upgrade --dry-run，再决定升级范围；更新公共源码不会自动更新已安装 Skill 或私人仓库。
links:
  - label: 查看 GitHub
    url: https://github.com/alexliu072903-bit/cairn-context
---
## 为什么要保留决定记忆

新开的 Agent session 不知道项目为什么形成今天的结构。把全部历史塞进 Prompt 会带来噪音，只靠对话又会让已经确认的决定丢失。即使手里已有一份短摘要，原决定变化之后，它也可能过期。

## 把当前任务、短期 brief 和原始决定分开

公开 Skill 保持精简路由，按任务需要加载 recall、record、operations 或 access 合同，让入口保持简短，同时保留详细规则。

L1 是 host Agent 当前的任务、输入和已经读过的证据，足够时就继续工作。L2 是由 host 持有、针对当前任务的短期候选 brief。L3 是用户自己的仓库，是原始决定、修订和纠错的唯一长期事实来源。

brief 不足、过期、被截断或存在冲突时，Agent 回到 L3 读取原记录。已知决定 ID，或要创建、替代、撤销、纠正决定时，直接访问 L3。

## 复用 brief 之前先校验

`brief` 生成有边界的候选集合，`brief-check` 将它与当前项目快照对照：

- `fresh + use_brief`：快照仍有效，brief 包含足够的边界，可以使用。
- `fresh + read_source`：快照仍有效，但还需要打开原始证据。
- `stale + rebuild`：项目决定已经变化，需要重新生成 brief。

项目中的决定变化，会使该项目已有的 brief 失效。候选筛选采用决定 ID、标题、结论和范围上的确定性词面匹配，不是 embedding 或语义排序。空 brief 不代表没有相关决定；适用性和是否需要原文仍由 Agent 判断。

## 决定变化与纠错

长期决定需要用户明确意图。仓库支持 `create`、`supersede`、`revoke` 和 `correct`，保留原记录与修订历史；写入检查预期 revision，中断后按文档中的恢复路径处理。

## 当前公开版本与限制

以上描述的是公开仓库当前提供的能力。更新公共源码，不会自动更新已安装 Skill 或私人决定仓库；已有安装应先检查 `status` 和 `upgrade --dry-run`，再决定升级范围。

Cairn 不提供语义检索、自动学习或常驻 Hot Context 服务。L2 始终是 host 持有的短期投影，L3 保留长期事实。
