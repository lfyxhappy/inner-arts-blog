export type Post = {
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  readTime: string;
  category: string;
  body: string[];
};

export type Project = {
  slug: string;
  name: string;
  year: string;
  description: string;
  summary: string;
  stack: string[];
  href: string;
};

export const site = {
  name: "Inner Arts.",
  title: "Inner Arts",
  description:
    "一个带着作品集与知识库气质的静态博客，记录设计、开发与长期主义的思考。",
  email: "hello@example.com",
  location: "中国",
};

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/writing/", label: "Writing" },
  { href: "/projects/", label: "Projects" },
  { href: "/about/", label: "About" },
];

export const socialLinks = [
  { href: "#", label: "GitHub", icon: "github" },
  { href: "#", label: "Twitter", icon: "twitter" },
  { href: "#", label: "Instagram", icon: "instagram" },
  { href: `mailto:${site.email}`, label: "Mail", icon: "mail" },
];

export const posts: Post[] = [
  {
    slug: "silence-and-restraint",
    date: "2026.05.16",
    title: "留白不是空，而是为真正重要的内容腾出呼吸",
    excerpt:
      "当页面不再试图解释一切，文字、图像和人的注意力才终于开始对齐。",
    readTime: "6 min read",
    category: "Design",
    body: [
      "很多人第一次做个人站点时，会本能地想把自己会的东西都摆出来。技能、经历、想法、链接、截图、项目、标签，一层又一层，像生怕别人看不见自己做过多少事。",
      "但真正耐看的个人博客，反而通常是克制的。它不会用信息密度去证明价值，而是用取舍去建立气质。读者翻开页面的那一刻，最先感受到的不是你会什么，而是你怎么看待世界。",
      "留白并不意味着简陋。它更像一种态度：只把最值得留下的东西放在最前面，把其余内容交给节奏和结构去慢慢展开。这样做的结果，是页面更安静，表达也更有力。",
      "如果一个站点既想当名片、又想当知识库、还想当作品墙，那它更需要秩序。留白就是秩序的一部分。它帮助不同类型的内容找到各自的位置，而不是挤在同一个第一屏里互相争夺注意力。",
    ],
  },
  {
    slug: "building-a-digital-garden",
    date: "2026.05.10",
    title: "把博客当作数字花园，而不是一次性展示柜",
    excerpt:
      "与其追求一次发布时的完整，不如让内容像植物一样，允许缓慢生长、分枝和回连。",
    readTime: "7 min read",
    category: "Notes",
    body: [
      "作品集式博客最容易掉进的坑，是只在准备求职、发布项目或者想展示时才更新。这样的站点很快就会停在某个版本，像被封存起来的旧简历。",
      "我更喜欢把它理解成数字花园。它不要求每篇文章都像正式出版物那样完美，而是允许半成品、札记、索引和长期更新的页面并存。重要的不是每一页都精致，而是整个系统是否在持续生长。",
      "当我们接受站点可以是活的，导航结构就会发生变化。首页不必承担所有说明职责，它可以只是一个入口。真正有价值的内容，会在写作页、项目页和知识节点之间慢慢形成网络。",
      "静态站点很适合这种模式。它足够轻，更新成本低，也让人更愿意频繁动手。长期来看，决定博客生命力的从来不是技术栈多先进，而是你是否愿意不断往里面加真实的东西。",
    ],
  },
  {
    slug: "calm-interface-craft",
    date: "2026.04.28",
    title: "安静界面的工艺感，来自细节的一致性",
    excerpt:
      "真正显得高级的并不是炫目的动效，而是颜色、间距、字重和节奏之间没有互相背叛。",
    readTime: "5 min read",
    category: "Craft",
    body: [
      "深色界面很容易做得酷，也很容易做得廉价。差别往往不在于用了什么颜色，而在于这些颜色之间是否存在清楚的层次关系。",
      "比如背景、内容卡片、边框、次级文字、按钮悬停，它们都应该像同一个世界里的不同材质，而不是来自五套互不相干的配色方案。只要其中一个环节出戏，整个页面的可信度就会下降。",
      "同样的道理也适用于排版。标题、正文、注释、导航，如果只是机械地调大调小，并不会自然地产生秩序。真正舒服的界面，通常有一套非常稳定的文字节奏，让用户几乎不用学习就能找到重点。",
      "所以所谓风格，最后落到手上往往不是灵感，而是工艺。你愿不愿意把一个页面来回打磨十次，决定了它到底只是好看，还是耐看。",
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "midnight-index",
    name: "Midnight Index",
    year: "2026",
    description: "一个把知识笔记、专题索引和长文写作串在一起的个人知识中枢。",
    summary:
      "围绕 Markdown 原文、专题入口和本地优先工作流设计的知识库站点结构，强调可读性与长期维护。",
    stack: ["Astro", "MDX", "Search", "Static Export"],
    href: "#",
  },
  {
    slug: "silent-canvas",
    name: "Silent Canvas",
    year: "2025",
    description: "偏作品集表达的静态展示页，强调节奏、留白和影像氛围。",
    summary:
      "将项目拆成叙事型卡片与细节页，兼顾阅读体验和视觉识别度，适合设计与开发混合型作者。",
    stack: ["React", "Motion", "Static Assets"],
    href: "#",
  },
  {
    slug: "aurora-notes",
    name: "Aurora Notes",
    year: "2025",
    description: "用于沉淀技术文章、学习路线和阶段性总结的轻量写作系统。",
    summary:
      "把博客当作数字花园来经营，支持专题聚合、文章回链和渐进式扩写。",
    stack: ["Markdown", "Content Collections", "RSS"],
    href: "#",
  },
];
