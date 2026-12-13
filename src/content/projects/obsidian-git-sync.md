---
title: Obsidian Git Sync
description: "让 Agent 只同步你选定的 Obsidian 文件夹，推送到 GitHub 前先预览范围。"
year: 2026
category: Skill
type: Skill
status: Available
source: Open source
draft: false
order: 6
specimen: sync
cover:
  image: project-assets/obsidian-git-sync-editorial.webp
  alt: 一个蓝色文件夹穿过筛选开口，沿提交节点通向仓库，灰色文件夹留在本地的纸拼贴
  altEn: A paper collage of a blue folder passing a filter and commit nodes toward a repository, while grey folders stay local
image: project-assets/obsidian-git-sync.png
imageAlt: Obsidian Git Sync Skill 的公开 GitHub 仓库，包含 Windows 与 macOS 脚本、双语说明和 Skill 文件
evidenceCaption: 公开 GitHub 仓库：Skill 文件、双平台脚本和 allowlist 同步方式都可以查看。
problem: 自动同步整个 vault 很方便，也可能把私人内容一起传上去。
contribution: 把 Git 初始化和同步封装成支持预览、备份和 allowlist 的 Agent Skill。
current: "MIT 开源，提供 Windows/macOS 全量与指定文件夹模式；写入前先核对范围与可达历史，保护现有分支、staging、origin 和 ignore 规则。"
example:
  title: "只同步 SKILL 和 daily 两个文件夹"
  titleEn: "Sync only the SKILL and daily folders"
  source: https://github.com/alexliu072903-bit/obsidian-git-sync-skill#run-it-yourself
brief:
  - label: "目标仓库"
    text: "you/obsidian-notes（示例空仓库）。先运行只读预览，确认前不写入、不推送。"
  - label: "同步范围"
    text: "仅选中 SKILL/ 和 daily/，提交时还会包含 .gitignore。其他笔记目录、.obsidian/ 和 .trash/ 都排除在外。"
  - label: "何时中止"
    text: "如果待推送分支的历史中包含范围外的笔记，同步会中止。修改忽略规则无法清除历史记录。"
en:
  description: "Ask your agent to sync selected Obsidian folders to GitHub. Preview what will leave your device first."
  imageAlt: The public Obsidian Git Sync Skill repository, with Windows and macOS scripts, bilingual docs, and the Skill file
  evidenceCaption: The public repository. The Skill file, the two platform scripts, and the allowlist approach can all be inspected.
  brief:
    - label: "Destination"
      text: "you/obsidian-notes is an example empty repository. A dry run makes no changes and pushes nothing."
    - label: "Included"
      text: "SKILL/ and daily/ are selected. The commit also includes .gitignore. Other note folders, .obsidian/ and .trash/ are excluded."
    - label: "When it stops"
      text: "Sync stops if the branch history contains notes outside the selection. Ignore rules cannot erase prior commits."
  sections:
    - heading: The problem
      paragraphs:
        - >-
          Git preserves Markdown history, but repository setup, ignore rules, remotes, and the first push are unfamiliar to many Obsidian users. Automatically syncing a vault can also send private notes or plugin data to the wrong destination. The user needs to control both the selected files and the history that leaves the machine.
    - heading: Choose the scope before syncing
      paragraphs:
        - >-
          Tell Claude Code, Codex, or another Agent which vault and folders should sync. The Skill asks for the remote and mode, then uses the macOS Bash or Windows PowerShell script. Full mode is for private backup; selected-folder mode stages only the named directories and managed ignore rules keep other folders excluded.
        - >-
          Before writing, read-only preflight checks the Git root, current branch, staged input, origin, selected paths, and reachable history. It rejects unsafe scope rather than treating new ignore rules as a way to erase older commits. User ignore rules are retained, backups stay in Git metadata, and the actual staged set is checked before commit.
    - heading: Preserve work when a push fails
      paragraphs:
        - >-
          Success requires a successful push. A failed push keeps the local commit for retry, without rewriting history. Automated Obsidian plugins have their own staging behavior, so their scope should be checked separately before enabling ongoing sync.
    - heading: Current state and verification
      paragraphs:
        - >-
          The update is merged into main. Real-Git fixture checks pass on macOS and Windows PowerShell 5.1/7 in CI, using temporary vaults and local bare remotes. This work has not upgraded an installed Skill, accessed a real user vault, pushed to real GitHub, or verified an automatic sync plugin.
  readmeSteps:
    - "Follow the main README to install the Skill in the appropriate Claude Code, Codex, or other host skills directory."
    - Ask the Agent to sync the vault, supplying the intended remote and full or selected-folder scope; review the plan before execution.
    - Inspect preflight results, scope, and reachable history before approving execution; a failed push retains the local commit for retry.
readme:
  url: https://github.com/alexliu072903-bit/obsidian-git-sync-skill#install
  steps:
    - "按 main README 安装到 Claude Code、Codex 或其他 host 的 skills 目录。"
    - 向 Agent 提供 vault、目标仓库与全量或指定文件夹范围，执行前先查看计划。
    - 批准执行前检查 preflight 结果、范围与可达历史；push 失败时保留本地 commit 供重试。
links:
  - label: 源码
    labelEn: GitHub
    url: https://github.com/alexliu072903-bit/obsidian-git-sync-skill
  - label: "PR #2"
    labelEn: "PR #2"
    url: https://github.com/alexliu072903-bit/obsidian-git-sync-skill/pull/2
---
## 问题

Git 适合保存 Markdown 历史，但仓库初始化、ignore 规则、remote 和首次 push，对很多 Obsidian 用户并不顺手。自动同步整个 vault 也可能把私人笔记或插件数据送往错误的目标。需要控制的既包括所选文件，也包括会离开本地的历史。

## 先决定范围，再同步

向 Claude Code、Codex 或其他 Agent 说明要同步的 vault 与目录。Skill 询问 remote 和模式，再调用 macOS Bash 或 Windows PowerShell 脚本。全量模式适合私人备份；指定文件夹模式只 stage 所选目录，用托管 ignore 规则排除其他目录。

写入前先只读检查 Git 根、当前分支、staging、origin、所选路径与可达历史，范围不安全时拒绝继续，不把新增 ignore 规则当作清除旧提交的方法。用户的 ignore 规则保留，备份存放在 Git 元数据中，commit 前再核对实际 staged 集合。

## push 失败时保留已有工作

成功以 push 返回成功为准。push 失败保留本地 commit 供重试，不改写历史。Obsidian 自动同步插件有自己的 staging 行为，开启持续同步前还要单独检查它的范围。

## 当前状态与验证

源码更新已合并到 main，使用真实 Git 的临时夹具通过 macOS 与 Windows PowerShell 5.1/7 CI，目标为临时 vault 和本地 bare remote。本次工作没有升级已安装 Skill、访问真实用户 vault、执行真实 GitHub push 或验证自动同步插件。
