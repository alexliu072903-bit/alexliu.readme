---
title: Resume.AI
description: 我独立设计并开发了这款简历编辑器。你选出真实经历，AI 对照岗位要求改写，你逐处确认修改。
year: 2026
category: 产品
type: Product
status: Historical
source: Private source
draft: false
order: 1
specimen: resume
cover:
  image: project-assets/about-resume-ai-editorial-woman.webp
  width: 1672
  height: 941
  alt: 一位女性把经历册中选出的材料放进蓝框简历，并掀开对照纸检查修改，旁边有岗位说明
  altEn: A woman selects material from an experience folio for a cyan-framed resume and lifts a comparison sheet to review changes beside a job brief
productEntry:
  definition: 依据真实经历，针对岗位改写简历
  definitionEn: Tailor a resume to a role using actual experience
  role: 独立设计与开发
  roleEn: Independent design and development
  ownership: 个人项目
  ownershipEn: Personal project
  state: 2026.04–2026.08 · 已停运
  stateEn: Apr–Aug 2026 · Discontinued
illustration: project-assets/resume-ai-mechanism.zh.svg
illustrationEn: project-assets/resume-ai-mechanism.en.svg
illustrationAlt: Resume.AI 机制说明图：简历、JD 和经历笔记先由用户选择进入 Context，再经过改写、Diff 审阅和文档导出
illustrationCaption: 机制说明图：用户先决定哪些材料作为证据，AI 才开始改写；最终修改仍由用户审阅。
image: project-assets/resume-ai.png
imageWidth: 1440
imageHeight: 900
imageAlt: Resume.AI 在线编辑器，左侧导入简历、JD 和知识库，中间编辑简历，右侧与 AI 对话
evidenceCaption: 最后一个版本的编辑器：左侧导入简历、JD 和知识库，中间编辑，右侧与 AI 对话改写。
problem: 每个岗位的 JD 都不同，需要重新判断哪些经历值得写进简历。
contribution: 独立设计并开发完整流程：JD 图片 OCR、简历结构解析、对话改写、修改前后 Diff 对比、中英文 Word 导出；并用两篇小红书笔记做冷启动验证。
current: 已停止公开运行，没有可访问的入口；保留最后版本的截图，源码私有。
brief:
  - label: 选材
    text: 针对同一份岗位描述，我让用户先选出能支撑岗位要求的项目经历和笔记，限定 AI 可以引用的内容。
  - label: 审阅
    text: 导入岗位截图后，编辑器识别其中的文字。每轮改写都能对照原文逐项检查，确认后再导出中文或英文 Word 文档。
en:
  description: I designed and built a resume editor that tailors a resume to a job using only the experience you select. You review each change.
  imageAlt: The Resume.AI online editor, with the resume, JD, and knowledge base imported on the left, the editor in the middle, and the AI chat on the right
  evidenceCaption: The last version of the editor, with imports on the left, the resume in the middle, and the rewrite chat on the right.
  illustrationAlt: Resume.AI mechanism diagram showing a resume, job description, and notes moving through user-controlled context selection, rewriting, diff review, and document export
  illustrationCaption: Mechanism diagram. The user chooses which material counts as evidence before the AI rewrites; the user still reviews the final changes.
  brief:
    - label: Evidence
      text: I let users choose which projects and notes support the job requirements before the AI drafts a revision.
    - label: Review
      text: The editor reads a job description from a screenshot. Users can compare each draft with the original before exporting a Word document in Chinese or English.
  sections:
    - heading: The problem
      paragraphs:
        - >-
          Tailoring a resume to a new job description is mainly a judgment problem: which parts of a person's experience deserve to be included. Traditional templates change the layout, while general-purpose AI often turns different people into the same polished candidate.
        - >-
          I already had experience scattered across Obsidian, project documents, and GitHub. The material existed; what was missing was a stable way to connect it to one specific role and rewrite it in the language of that job.
    - heading: The approach
      paragraphs:
        - >-
          Resume.AI brought the existing resume, target JD, and personal experience notes into one workspace. The user chose which experience could enter the Context, the AI analyzed the gap and rewrote in rounds, and the user kept editing before exporting to Word.
        - >-
          The product moved from v0.4 to v2.1. Its goal narrowed from generating a better resume in one click to helping people find evidence in material they already had, without inventing a person who did not exist. Knowledge selection, role matching, conversational rewriting, and the editor became one path rather than separate features.
    - heading: Cold start
      paragraphs:
        - >-
          After reading about fraud in paid job coaching, I built the first version over a weekend with Claude Code. My two launch posts on Xiaohongshu received about 50,000 views in total, according to my CV.
    - heading: Current state
      paragraphs:
        - >-
          Resume.AI is no longer publicly available. The source is private, there is no live entry point, and the screenshot on this page comes from the final version.
xiaohongshu:
  capturedOn: '2026-10-01'
  posts:
    - image: project-assets/resume-ai-xhs-1.jpg
      likes: 3072
      saves: 1198
      alt: 小红书笔记《我将用 AI 使这种骗子失业》，3,072 赞、1,198 收藏。
      altEn: The first Xiaohongshu post introducing the editor, with 3,072 likes and 1,198 saves.
      caption: 上线前一天，我发布了第一版预告。
      captionEn: I shared a preview the day before launch.
    - image: project-assets/resume-ai-xhs-2.jpg
      likes: 1511
      saves: 1198
      alt: 小红书笔记《后续来了》，1,511 赞、1,198 收藏。
      altEn: The follow-up post, with 1,511 likes and 1,198 saves.
      caption: 更新笔记中提到的「再次上线」是当时的状态，产品现已停运。
      captionEn: This update announced a relaunch. The product has since been discontinued.
links: []
---
## 问题

对着不同的 JD 改简历，难处在于判断哪些经历值得写。传统模板只能改排版，通用 AI 又容易把每个人写成同一种标准样子。

我已经在 Obsidian、项目文档和 GitHub 里留下了很多经历，但它们和某一份具体 JD 之间没有稳定的连接。材料已经很多，缺的是把它们重组成岗位语言的方法。

## 做法

Resume.AI 把现有简历、目标岗位 JD 和个人经历知识库放进同一个工作区。用户先选定哪些经历可以进入 Context，AI 再分析差距、逐轮改写，用户在编辑器里继续修改并导出 Word。

产品从 v0.4 迭代到 v2.1。目标逐渐收窄：最初想做一键生成更好的简历，后来改成帮用户从已有材料里找到证据，不替用户编造一个不存在的人。知识库选择、岗位匹配、对话改写和编辑器因此属于同一条路径。

## 冷启动

看到一篇关于求职辅导消费欺诈的小红书笔记后，我用一个周末和 Claude Code 做出第一版。按我的简历记录，冷启动时发布的两篇小红书笔记累计约 5 万次浏览。

## 现状

已停止公开运行，源码私有，没有可访问的入口。页面上的截图来自最后一个版本。
