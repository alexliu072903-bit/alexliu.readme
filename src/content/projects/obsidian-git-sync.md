---
title: Obsidian Git Sync
description: 由 Claude Code、Codex 等 Agent 调用的 Obsidian 同步 Skill；先决定哪些文件夹可以离开本地，再同步到 GitHub。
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
current: "MIT 开源，提供 Windows/macOS 全量与指定文件夹模式；只读 preflight、范围与分支保护更新在 PR #2，待合并。"
brief:
  - label: 场景
    text: 想把 Obsidian vault 同步到 GitHub，又需要先决定哪些内容可以上传。
  - label: 做法
    text: 对 Claude Code、Codex 或其他读取 SKILL.md 的 Agent 说明 vault、仓库和同步范围，选择全量或指定文件夹，先查看计划再执行。
  - label: 现状
    text: "MIT 开源。PR #2 正在补只读 preflight、Git 根/分支/staging 保护与可达历史范围检查，尚未合并；各平台验证范围见 PR。"
en:
  description: An Obsidian sync Skill for Claude Code, Codex, and other Agents. Choose which folders may leave your machine before syncing to GitHub.
  imageAlt: The public Obsidian Git Sync Skill repository, with Windows and macOS scripts, bilingual docs, and the Skill file
  evidenceCaption: The public repository. The Skill file, the two platform scripts, and the allowlist approach can all be inspected.
  brief:
    - label: Situation
      text: You want to sync an Obsidian vault to GitHub but need to decide first what may be uploaded.
    - label: What it does
      text: Tell Claude Code, Codex, or another Agent that reads SKILL.md the vault, remote, and scope; choose full or selected-folder mode, review the plan, then run.
    - label: Status
      text: "MIT licensed. PR #2 adds read-only preflight, Git-root/branch/staging protection, and reachable-history scope checks. It is not merged; platform validation is reported in the PR."
  sections:
    - heading: The problem
      paragraphs:
        - >-
          Git is well suited to preserving Markdown history, but repository setup, .gitignore rules, remotes, the first push, and platform-specific scripts are not straightforward for many Obsidian users. More importantly, automatically syncing an entire vault can send plugin settings, attachments, or private notes to the wrong repository.
    - heading: The approach
      paragraphs:
        - >-
          You can tell the Agent, “Sync my Obsidian SKILL and daily folders to GitHub.” The Skill asks for the vault, remote, and sync mode, then invokes the Windows PowerShell or macOS shell script.
        - >-
          Full mode is for a complete private backup. Allowlist mode ignores the whole vault by default and opens only the folders the user selected. The scripts support a dry-run preview, exclude .obsidian by default, and back up the existing .gitignore before the macOS script replaces it.
    - heading: Pending scope-protection update
      paragraphs:
        - >-
          PR #2 checks the Git root, current branch, staged input, origin, selected paths, and reachable history before writes. It preserves user ignore rules, keeps ignore backups in Git metadata, and validates the actual staged set. A failed push retains the local commit rather than reporting sync success or rewriting history.
        - >-
          These changes are in the pending PR, not main. Validation uses temporary vaults and local bare remotes; it does not exercise a real user vault, GitHub push, or automatic sync plugin. Platform checks remain visible in the PR.
    - heading: Current state
      paragraphs:
        - >-
          The project is MIT licensed. Windows and macOS support both full-vault and allowlist sync. The implementation is deliberately small: automation handles the mechanical steps, while the user still decides what may leave the machine.
  readmeSteps:
    - "Install the main Skill into the appropriate Claude Code, Codex, or other host skills directory; inspect pending PR #2 separately."
    - Ask the Agent to sync the vault, supplying the intended remote and full or selected-folder scope; review the plan before execution.
    - Read the pending preflight/history-protection changes and platform checks before choosing a version; updating this page does not update an installed Skill.
readme:
  url: https://github.com/alexliu072903-bit/obsidian-git-sync-skill#usage
  steps:
    - "按 Claude Code、Codex 或其他 host 的目录安装 main Skill，待合并 PR #2 单独核对。"
    - 向 Agent 提供 vault、目标仓库与全量或指定文件夹范围，执行前先查看计划。
    - 选择版本前查看待合并的 preflight/历史范围保护与平台检查；网页更新不会自动升级已安装 Skill。
links:
  - label: 查看源码仓库
    labelEn: View source repository
    url: https://github.com/alexliu072903-bit/obsidian-git-sync-skill
  - label: "查看更新 PR #2（待合并）"
    labelEn: "Review update PR #2 (pending)"
    url: https://github.com/alexliu072903-bit/obsidian-git-sync-skill/pull/2
---
## 问题

Git 很适合保存 Markdown 的历史，但初始化、`.gitignore`、remote、首次 push 和跨平台脚本，对很多 Obsidian 用户并不顺手。更麻烦的是，“自动同步整个 vault”可能顺手把插件设置、附件或私人笔记送进错误的仓库。

## 做法

你可以直接对 Agent 说：“同步我的 Obsidian SKILL 和 daily 文件夹到 GitHub。”Skill 会先询问 vault、remote 和同步模式，再调用 Windows PowerShell 或 macOS Shell 脚本完成设置。

全量模式适合完整的 Private backup。allowlist 模式默认忽略整个 vault，只开放你指定的目录。脚本支持 `dry-run` 预览，默认不包含 `.obsidian`；macOS 脚本在覆盖 `.gitignore` 之前会备份原文件。

## 现状

MIT 开源，Windows 和 macOS 都支持全量与 allowlist 两种模式。规模很小，保留的原则是：自动化替人完成机械步骤，信息的边界仍然由人来定。

## 待合并的范围保护更新

PR #2 在写入前检查 Git 根、当前分支、staging、origin、所选路径和推送分支的可达历史，保留用户 ignore 规则，把 ignore 备份放在 Git 元数据中，并核对实际 staged 集合。push 失败保留本地 commit，不虚报同步成功，也不自动改写历史。

这些改动尚未合并到 main。验证使用临时 vault 与本地 bare remote，没有访问真实用户 vault、执行真实 GitHub push 或验证自动同步插件；各平台检查情况见 PR。
