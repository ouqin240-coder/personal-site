import type { Profile } from '@/types/content'

// 个人信息 —— 内容与视图分离，替换真实内容只改这里。
export const profile: Profile = {
  name: 'Yuki 朱',
  role: 'AI训练师',
  location: '深圳·广州',
  tagline: '裁织智序星河',
  taglineSub: 'WEAVE WISDOM STARS',
  intro:
    '以标注为针，数据为线，裁织智序星河，雕琢AI心智',
  aboutHeadline: '我的工作围绕三件事：数据、对齐、评测，让模型既聪明又可信',
  aboutBody: [
    '数据：制定标注规范与质检流程，处理多模态文本、RAG 与指令类语料，完成清洗、去重、脱敏与歧义剔除，用一致性指标把数据质量稳定在可用的高位',
    '对齐：设计偏好数据与奖励信号，做 prompt 优化、输出纠错与思维链校准，在有用性与无害性之间找到更稳的平衡',
    '评测：建立覆盖事实性、安全与拒答的评测基准，配合人工复核闭环迭代训练规则，让“变好了”有数据、可复现',
  ],
  portrait: 'https://picsum.photos/seed/yukizhu-portrait/800/1000',
  contacts: [
    { label: '邮箱', value: 'ameliezhu123@163.com', href: 'mailto:ameliezhu123@163.com' },
    { label: '微信', value: 'cgqb30', href: null },
    { label: '所在地', value: ' 深圳·广州 ', href: null },
  ],
  socials: [
    { label: '抖音', href: '#' },
    { label: '小红书', href: '#' },
    { label: 'Bilibili', href: '#' },
  ],
  stats: [
    { value: '3', suffix: '年', label: 'AI 训练经验' },
    { value: '10', suffix: '+', label: '参与项目' },
    { value: '3', suffix: '类', label: '数据领域' },
    { value: '10', suffix: 'w+', label: '处理样本' },
  ],
}
