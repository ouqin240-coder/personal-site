// 全局内容类型定义。

export interface Stat {
  value: string
  suffix: string
  label: string
}

export interface Contact {
  label: string
  value: string
  href: string | null
}

export interface Social {
  label: string
  href: string
}

export interface Profile {
  name: string
  role: string
  location: string
  tagline: string
  taglineSub: string
  intro: string
  aboutHeadline: string
  aboutBody: string[]
  portrait: string
  contacts: Contact[]
  socials: Social[]
  stats: Stat[]
}

export interface Project {
  id: string
  title: string
  category: string
  year: string
  summary: string
  /** 占位封面渐变；放入真实图片后改用 image */
  cover: string
  image: string | null
  tags: string[]
  /** 项目角色（我负责什么） */
  role?: string
  /** 详情页正文段落 */
  content: string[]
  /** 可量化结果 */
  outcomes?: string[]
}

export interface Article {
  id: string
  title: string
  excerpt: string
  date: string
  readingTime: string
  category: string
  /** 详情页正文段落 */
  content: string[]
}

export interface Strength {
  id: string
  icon: string
  title: string
  description: string
}
