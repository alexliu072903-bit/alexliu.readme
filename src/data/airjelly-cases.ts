export interface CaseText {
  zh: string;
  en: string;
}

interface CasePoint {
  title: CaseText;
  text: CaseText;
}

export interface AirJellyCase {
  id: 'context-consumption' | 'monetization';
  label: CaseText;
  title: CaseText;
  judgment: CaseText;
  role: CaseText;
  media: {
    image: CaseText;
    width: number;
    height: number;
    alt: CaseText;
    caption: CaseText;
    source: CaseText;
    sourceLabel: CaseText;
  };
  problem: CaseText[];
  decisions: [CasePoint, CasePoint, CasePoint];
  delivery: CasePoint[];
  publicState: CaseText[];
}

export const airjellyCases: AirJellyCase[] = [
  {
    id: 'context-consumption',
    label: { zh: 'Context Consumption · 上下文消费', en: 'Context Consumption' },
    title: {
      zh: '让外部 Agent 用上已有的工作背景',
      en: 'Bring existing work context into external Agents',
    },
    judgment: {
      zh: '让 Context 进入用户已经在用的 Agent，并让用户看见它取用了什么、来自哪里。',
      en: 'Bring Context into the Agents people already use, and make what was consumed and where it came from visible to the user.',
    },
    role: {
      zh: '我是 AirJelly 2.0 的核心产品经理之一，提出并推进为外部 Agent 整合 Context 的方向，参与 2.0 产品体系与功能规划。我把场景转成消费规则和交互定义，并与研发对齐接入、来源查看和用户可见性的实现路径。',
      en: 'As one of the core product managers of AirJelly 2.0, I proposed and advanced the direction of bringing Context together for external Agents, and helped shape the 2.0 product system and feature plan. I translated situations into consumption rules and interactions, then worked with engineering on the paths for integration, source inspection, and user visibility.',
    },
    media: {
      width: 1512,
      height: 947,
      image: {
        zh: 'project-assets/airjelly-recall-demo.zh.webp',
        en: 'project-assets/airjelly-recall-demo.en.webp',
      },
      alt: {
        zh: 'AirJelly 官网的 Recall 演示界面：示例活动热力图、Claude Code 与 Codex 连接状态，以及召回历史',
        en: 'The AirJelly website Recall demo, with an example activity heatmap, Claude Code and Codex connections, and recall history',
      },
      caption: {
        zh: '官网公开演示，使用示例数据；查看于 2026 年 11 月 29 日。官网当前仍使用 Recall（召回）介绍此能力，本文以 Context Consumption 描述我负责的产品方向。',
        en: 'Public website demo using example data, viewed on November 29, 2026. The website still introduces this capability as Recall; this case uses Context Consumption for the product direction I work on.',
      },
      source: {
        zh: 'https://www.airjelly.ai/zh-hans/blog/guides/main-feature-agent-context',
        en: 'https://www.airjelly.ai/en/blog/guides/main-feature-agent-context',
      },
      sourceLabel: { zh: '官网功能指南 ↗', en: 'Public feature guide ↗' },
    },
    problem: [
      {
        zh: '一项工作会经过聊天、文档、任务和多次 Agent 会话。人记得它们属于同一件事，下一次打开的 Codex 或 Claude Code 却未必知道之前的讨论与决定。用户因此需要重新找到材料，再解释一遍背景。',
        en: 'A piece of work moves through chats, documents, tasks, and multiple Agent sessions. A person knows these belong to the same task, but a fresh Codex or Claude Code session may not know the earlier discussions and decisions. The user has to find the material and explain the background again.',
      },
      {
        zh: '我的产品问题是：怎样把这些已有信息接到外部 Agent 的工作入口，同时保留范围、权限和来源的可见性？这个问题决定了接入方式，也决定了用户应该看到哪些记录。',
        en: 'The product question I worked on was how to connect that existing information to an external Agent while keeping scope, permissions, and sources understandable. That question shaped both the integration path and the records the user should see.',
      },
    ],
    decisions: [
      {
        title: { zh: '接入用户已经在用的 Agent', en: 'Meet users in the Agents they already use' },
        text: {
          zh: '我把 Codex、Claude Code 这类外部 Agent 作为 Context 的消费入口。工作已经在那里发生，接入已有工作流，才能让此前积累的背景在下一步任务中被用起来，也减少用户为了补背景而切换工具。',
          en: 'I treated external Agents such as Codex and Claude Code as the entry point for Context consumption. Work already happens there. Connecting to that workflow lets existing background inform the next task and reduces the tool switching needed to supply it.',
        },
      },
      {
        title: { zh: '把范围、相关性和预算写成消费规则', en: 'Define scope, relevance, and budget as consumption rules' },
        text: {
          zh: '“拿到 Context”之后，还要决定哪一部分可以交给这次任务。我负责把 Context 的组装、相关性排序、范围与 Token Budget，以及权限和多实例选择，转成可讨论的产品规则，再与研发对齐实现方式。这样，取用什么、取用多少和由谁决定，都有明确的设计对象。',
          en: 'Having access to Context still leaves a decision about what belongs in this task. I turned composition, relevance ranking, scope, Token Budget, permissions, and instance selection into product rules that could be reviewed with engineering. What is consumed, how much, and who controls it became explicit design questions.',
        },
      },
      {
        title: { zh: '让用户能从消费记录回到来源', en: 'Let users trace consumption back to its source' },
        text: {
          zh: '我把“用户知道哪些内容被消费”作为产品定义的一部分。官网当前呈现了查看召回记录、检查来源和回到原对话的路径；沿记录核对原文，是我在消费可见性上关注的重点。',
          en: 'I made visibility of consumed Context part of the product definition. The current website presents a path for viewing recall records, inspecting sources, and returning to the original conversation. Following a record back to the original text is a focus of my work on consumption visibility.',
        },
      },
    ],
    delivery: [
      {
        title: { zh: '先明确场景与消费对象', en: 'Define the situation and the consuming Agent' },
        text: {
          zh: '从用户切换应用、开启新会话和重复交代背景的场景出发，明确哪些已有信息需要交给哪一次 Agent 任务。',
          en: 'Start with switching apps, opening a new session, and repeating background; identify which existing information belongs in which Agent task.',
        },
      },
      {
        title: { zh: '把方向收敛成规则与交互', en: 'Turn the direction into rules and interactions' },
        text: {
          zh: '围绕接入、Context 的消费边界和用户可见性形成产品定义，并放进 2.0 的功能规划与优先级。',
          en: 'Define the integration, Context consumption boundaries, and user visibility, then place the work in the 2.0 feature plan and priorities.',
        },
      },
      {
        title: { zh: '与研发对齐接入和来源路径', en: 'Align the integration and source paths with engineering' },
        text: {
          zh: '把外部 Agent 如何接入、用户怎样查看记录和原始来源、怎样回到原对话，连成可实施的使用路径。',
          en: 'Connect Agent integration, record inspection, source viewing, and returning to the original conversation into an implementable user path.',
        },
      },
      {
        title: { zh: '通过公开界面呈现消费过程', en: 'Make the consumption path visible in the public interface' },
        text: {
          zh: '公开演示呈现了 Agent 连接状态与召回历史；功能指南进一步说明来源查看与回到原对话的路径。',
          en: 'The public demo shows Agent connections and recall history; the feature guide describes inspecting sources and returning to the original conversation.',
        },
      },
    ],
    publicState: [
      {
        zh: 'AirJelly 2.0 已发布并持续迭代。公开材料呈现了连接外部 Agent、查看召回记录与来源、回到原对话的路径。组装、排序、预算、权限和多实例等规则，属于我负责的产品定义与研发协作范围。',
        en: 'AirJelly 2.0 has shipped and continues to evolve. Public material presents the path from connecting an external Agent to inspecting recall records and sources and returning to the original conversation. Composition, ranking, budget, permissions, and instance rules belong to my product-definition and engineering-coordination scope.',
      },
    ],
  },
  {
    id: 'monetization',
    label: { zh: '商业化', en: 'Monetization' },
    title: { zh: '把套餐方案推进到付费路径', en: 'Carry the plan design into the payment journey' },
    judgment: {
      zh: '先确认用户和存量付费的实际情况，再把套餐、试用、积分与迁移收敛成一套规则，沿选择、支付和使用的路径推进落地。',
      en: 'Establish the actual user and existing-payment situation first, then bring plans, trials, credits, and migration into one set of rules across choosing, paying, and using the product.',
    },
    role: {
      zh: '我负责商业化方案与落地，覆盖套餐权益、定价与试用、积分规则、支付订阅和存量用户迁移。工作从比较方案、组织评审延伸到跨团队实施与上线验收，也包括官网定价页表达和发版后的权益走查。',
      en: 'I own monetization planning and delivery across plan entitlements, pricing and trials, credit rules, payments and subscriptions, and existing-user migration. The work runs from comparing options and coordinating reviews to cross-team implementation and release acceptance, including pricing-page communication and post-release entitlement checks.',
    },
    media: {
      width: 1160,
      height: 1210,
      image: { zh: 'project-assets/airjelly-pricing.zh.jpg', en: 'project-assets/airjelly-pricing.en.jpg' },
      alt: {
        zh: '2026 年 11 月 29 日的 AirJelly 官网定价页，选中年付，完整展示 Free、Plus、Pro、Max 四档套餐',
        en: 'The AirJelly pricing page on November 29, 2026, with annual billing selected and the Free, Plus, Pro, and Max plans visible',
      },
      caption: {
        zh: '当前官网定价页，截图于 2026 年 11 月 29 日，选中年付并按月均展示。此图记录当前公开呈现，不代表最初方案；实际价格和权益以官网为准。可打开原图查看细节。',
        en: 'Current public pricing page, captured on November 29, 2026, with annual billing selected and monthly averages displayed. This records the current presentation rather than the initial proposal; current prices and entitlements are defined by the website. Open the full image for detail.',
      },
      source: {
        zh: 'https://www.airjelly.ai/zh-hans/pricing?entry=website',
        en: 'https://www.airjelly.ai/en/pricing?entry=website',
      },
      sourceLabel: { zh: '官网定价页 ↗', en: 'Public pricing page ↗' },
    },
    problem: [
      {
        zh: '用户在定价页看到的是几个套餐，产品内部却要让权益、模型消耗、积分、试用、订阅状态和迁移规则一起工作。任何一处口径不一致，都会落到“买了什么、现在能用什么、之前的权益怎么办”这些具体问题上。',
        en: 'A visitor sees a few plans on a pricing page. Behind them, entitlements, model consumption, credits, trials, subscription state, and migration rules must work together. An inconsistency becomes a practical question: what did I buy, what can I use now, and what happens to what I already had?',
      },
      {
        zh: '我需要把方案推进到用户能理解和操作的路径，同时让产品、设计、研发与运营围绕同一套条件实施和验收。',
        en: 'My task was to carry the proposal into a journey users could understand and follow, while giving product, design, engineering, and operations the same conditions to implement and verify.',
      },
    ],
    decisions: [
      {
        title: { zh: '核实付费存量，再确定迁移范围', en: 'Verify existing payments before defining migration' },
        text: {
          zh: '我先核实真实的付费存量，再决定迁移需要覆盖哪些用户和权益。迁移范围会改变实施、运营与验收工作，不能只依据早期方案中的假设展开。',
          en: 'I checked the actual existing-payment situation before defining which users and entitlements migration needed to cover. That scope changes implementation, operations, and acceptance work, so it had to rest on the current situation rather than assumptions in an earlier plan.',
        },
      },
      {
        title: { zh: '把套餐、消耗与积分连成一套规则', en: 'Connect plans, consumption, and credits in one rule set' },
        text: {
          zh: '我把套餐权益、模型消耗与积分规则一起比较和评审，再对齐支付订阅、试用与迁移时的状态变化。用户看到的套餐说明和应用里实际判断权益的条件，需要来自同一套规则；评审中仍待定的部分则单独保留，避免在实施中变成默认结论。',
          en: 'I compared and reviewed entitlements, model consumption, and credits together, then aligned the state changes across subscriptions, trials, and migration. The plan a user reads and the conditions used to grant access need to come from the same rule set. Open decisions remained explicit so implementation would not silently turn them into settled policy.',
        },
      },
      {
        title: { zh: '让定价页帮助用户选择', en: 'Make the pricing page help people choose' },
        text: {
          zh: '我推动定价页从罗列参数转向说明不同档位的使用体验，用 Plus 作为唯一推荐档，并用应用图标表达连接能力。重点是让用户理解各档适合怎样的使用方式，再进入试用或升级，而不是先读完所有技术参数。',
          en: 'I pushed the pricing page from listing parameters toward describing the experience at each tier, with Plus as the single recommended plan and app icons expressing connections. The aim was to help users understand which plan fits their usage before starting a trial or upgrade.',
        },
      },
    ],
    delivery: [
      {
        title: { zh: '比较定价结构，补齐方案', en: 'Compare pricing structures and complete the proposal' },
        text: {
          zh: '研究竞品的套餐与定价方式，连同权益、模型消耗、试用和积分的选择一起比较，补齐用户使用与付费过程中需要的规则。',
          en: 'Study competing plan and pricing structures alongside entitlements, model consumption, trials, and credits, then fill the rule gaps across product use and payment.',
        },
      },
      {
        title: { zh: '通过评审区分已定规则和待定项', en: 'Separate agreed rules from open decisions in review' },
        text: {
          zh: '推进方案评审，把套餐、试用、积分和迁移中的条件对齐；需要继续判断的问题留作明确待定项。',
          en: 'Carry the proposal through review and align conditions across plans, trials, credits, and migration, while keeping unresolved questions explicit.',
        },
      },
      {
        title: { zh: '拆成五组实施与验收工作', en: 'Split delivery and acceptance into five workstreams' },
        text: {
          zh: '按支付、试用、积分、权益和迁移拆分工作，明确各组的责任与验收条件。方案覆盖新老用户的试用分支，以及未完成绑卡时怎样返回继续操作。',
          en: 'Split the work into payments, trials, credits, entitlements, and migration, with ownership and acceptance conditions for each. The design covered trial branches for new and existing users, and returning to continue after an unfinished card-linking step.',
        },
      },
      {
        title: { zh: '对齐定价页、试用和升级入口', en: 'Align the pricing page, trial, and upgrade entry points' },
        text: {
          zh: '把官网上的套餐表达和应用内的试用、升级路径一起检查，让用户从了解权益到开始操作时，仍然沿用同一套规则。',
          en: 'Review the public plan presentation together with in-app trial and upgrade paths, so the same rules carry from understanding entitlements to taking action.',
        },
      },
      {
        title: { zh: '发版后按不同身份走查权益', en: 'Check entitlements after release across account states' },
        text: {
          zh: '发版后按 Free 与付费身份走查功能权益，协调修复发现的问题，并跟进到验收收口。',
          en: 'After release, check feature entitlements as Free and paid users, coordinate fixes for issues found, and follow through on acceptance.',
        },
      },
    ],
    publicState: [
      {
        zh: '当前官网公开展示 Free、Plus、Pro、Max 四档，Plus 为推荐档。截图记录官网当前呈现；前文记录我当时的判断与推进过程。',
        en: 'The current website presents Free, Plus, Pro, and Max, with Plus recommended. The capture records the current public presentation; the account above describes my decisions and delivery process at the time.',
      },
    ],
  },
];
