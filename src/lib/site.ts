// 站点级元信息 —— 用于 SEO metadata 与导航，集中维护。

export const site = {
  name: 'Yuki 朱',
  role: 'AI 训练师',
  title: 'Yuki 朱 — AI 训练师作品集',
  description:
    'Yuki 朱是一位 AI 训练师，专注数据标注与质量体系、模型对齐（RLHF/DPO）、评测基准设计与提示工程。让模型既聪明，又可信。',
  url: 'https://zhubilan.ai',
  locale: 'zh_CN',
  email: 'ameliezhu123@163.com',
} as const

export const navLinks = [
  { href: '/', label: '首页' },
  { href: '/about', label: '关于' },
  { href: '/projects', label: '项目' },
  { href: '/writing', label: '文章' },
  { href: '/contact', label: '联系' },
] as const
