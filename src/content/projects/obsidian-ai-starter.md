---
title: Obsidian AI Starter
description: 一套可重复的安装脚本，把 Pi coding agent 接进已有的 Obsidian vault，支持 Windows 和 macOS。
year: 2026
category: 开源工具
type: Setup
status: Available
source: Open source
draft: false
order: 4
specimen: starter
cover:
  image: project-assets/obsidian-ai-starter-editorial.webp
  alt: 蓝色终端聊天面板接入打开的笔记本，对话纸片回到笔记里的纸拼贴
  altEn: A paper collage of a blue terminal chat panel connected to an open notebook, with conversation slips returning to the notes
image: project-assets/obsidian-ai-starter.png
imageAlt: Obsidian AI Starter 的公开 GitHub 仓库，包含跨平台安装脚本、补丁、测试和安装文档
evidenceCaption: 公开 GitHub 仓库：安装脚本、固定版本、跨平台 patch 与使用说明都可以查看。
problem: 本地 Agent 的集成常常卡在依赖、插件构建和跨平台差异上。
contribution: 把 Pi Agent 接入 Obsidian 的过程做成可重复、失败时会停止的安装脚本。
current: "MIT 开源，支持 Windows 10/11 和 macOS；插件和设置完整准备后再发布，保留自定义设置与现有 Git 分支/ref。Linux 与移动端不在支持范围。"
brief:
  - label: 场景
    text: 想在自己的 Obsidian vault 里和 Pi agent 对话，但不想自己处理 Node、插件构建和平台差异。
  - label: 做法
    text: 检查环境并安装固定版本的 Pi 与插件；补丁、构建和设置合并全部完成后，再把完整候选发布到 vault，保留原有自定义设置。
  - label: 现状
    text: "MIT 开源；模型账号或 API key 由你自己提供。普通发布失败保留恢复路径，可选备份保留现有分支与 ref，并在 Git 写入前预览和确认。"
en:
  description: A repeatable installer that brings the Pi coding agent into an existing Obsidian vault on Windows and macOS.
  imageAlt: The public Obsidian AI Starter GitHub repository, with cross-platform installers, patches, tests, and setup docs
  evidenceCaption: The public repository. Installers, pinned versions, cross-platform patches, and setup notes can all be inspected.
  brief:
    - label: Situation
      text: You want to chat with the Pi agent inside your own Obsidian vault without handling Node, plugin builds, and platform differences yourself.
    - label: What it does
      text: The installer checks the environment and pinned components, then completes patching, building, and settings merge before publishing the full candidate into the vault, preserving custom settings.
    - label: Status
      text: "MIT licensed; you provide your own model account or API key. Ordinary publication failures have a recovery path. Optional backup preserves existing branches and refs, with preview and confirmation before Git writes."
  sections:
    - heading: The problem
      paragraphs:
        - >-
          Putting an AI inside a knowledge base sounds like a small integration. In practice it crosses Node, plugin builds, model sign-in, vault permissions, Windows and macOS differences, and private backups. One failed step can leave the idea of a personal AI workspace stuck at setup.
        - >-
          The project came from my own need: conversations with an Agent should return to my Markdown instead of remaining inside the history of a subscription product.
    - heading: The approach
      paragraphs:
        - >-
          Obsidian AI Starter combines the Pi Agent, vault tools, and an Obsidian plugin into a repeatable installation. The script validates the target directory and dependencies, installs pinned versions, checks out a fixed commit, applies cross-platform patches, builds the plugin, and writes it into the local vault.
    - heading: Prepare the full candidate before publication
      paragraphs:
        - >-
          The installer prepares the plugin and merged settings as a complete temporary candidate before publication. It preserves custom fields and existing defaults, checks the installed files again before replacement, and restores this run's changes after ordinary publication failure without overwriting later edits. Forced termination or power loss is outside that four-file transaction guarantee.
        - >-
          Optional backup preserves existing branches and refs, previews through a disposable index, and requires confirmation before vault Git writes. Detached or parent repositories, staged input, origin conflicts, and non-empty remotes are refused before Git mutation. A failed push retains its local commit for retry.
    - heading: Permission boundary
      paragraphs:
        - >-
          The vault is the working directory, but the Agent is not sandboxed from the permissions of the current user. GitHub backup is off by default and runs only after the user provides an empty private repository and confirms again before the push.
    - heading: Current state
      paragraphs:
        - >-
          The project is MIT licensed, with pinned dependencies and support for Windows 10/11 and macOS. It is an installation and integration layer rather than a fork of Pi or the Obsidian plugin. Windows requires Git for Windows, and Node.js must be version 22.19 or newer.
    - heading: Verification scope
      paragraphs:
        - >-
          The source update is merged into main. Temporary-settings and real-Git fixtures pass on macOS and Windows PowerShell 5.1/7 in CI. This work has not upgraded a local Skill, installed into a real Obsidian vault, or verified model login/chat.
  readmeSteps:
    - "Follow the main README and run the setup script for your platform with an existing vault path."
    - In Obsidian, enable the Pi plugin and register the command line interface on PATH.
    - Run pi to sign in, then open Pi chat from the Command Palette.
readme:
  url: https://github.com/alexliu072903-bit/obsidian-ai-starter#install
  steps:
    - "按 main README 运行对应平台的 setup，并传入已有 vault 路径。"
    - 在 Obsidian 中启用 Pi plugin，并在 Command line interface 里选择 Register for PATH。
    - 运行 pi 完成登录，再从 Command Palette 打开 Pi chat。
links:
  - label: 查看源码仓库
    labelEn: View source repository
    url: https://github.com/alexliu072903-bit/obsidian-ai-starter
  - label: "本次更新 PR #2"
    labelEn: "View update PR #2"
    url: https://github.com/alexliu072903-bit/obsidian-ai-starter/pull/2
---
## 问题

把 AI 放进知识库听起来是个简单集成，实际要跨过 Node、插件构建、模型登录、vault 权限、平台差异和私人备份。项目来自我自己的需求：和 Agent 的对话应该回到 Markdown 里，而不只留在会话历史中。

## 准备完整候选，再发布

Obsidian AI Starter 把 Pi Agent、vault tools 和 Obsidian 插件组合为可重复安装的环境。脚本验证目录与依赖，安装固定版本、获取固定 commit、应用补丁并构建；插件和合并设置全部准备好后才发布，保留自定义字段与已有默认值。

替换前再次核对已安装文件。普通发布失败时恢复本次改动，并保留用户后续编辑；四个文件的发布不承诺断电或强制终止时仍是原子事务。

## 可选备份与权限边界

备份默认关闭。启用时保留已有分支和 ref，通过临时 index 预览，并在 vault 的 Git 写入前要求确认。detached/父级仓库、已有 staging、origin 冲突和非空 remote 会在 Git 改动前被拒绝；push 失败保留本地 commit 供重试。

vault 是工作目录，Pi 仍拥有当前用户允许的文件、Shell 和网络权限，并没有被限制在 vault 沙箱内。模型账号或 API key 由用户自行提供。

## 当前状态与验证

MIT 开源，支持 Windows 10/11 和 macOS，依赖固定版本；Windows 需要 Git for Windows，Node.js 需要 22.19 以上。它是安装与集成层，没有 fork Pi 或 Obsidian 插件。

源码更新已合并到 main，临时设置与真实 Git 夹具通过 macOS 和 Windows PowerShell 5.1/7 CI。本次工作没有升级本机 Skill、安装到真实 Obsidian vault 或验证模型登录/聊天。
