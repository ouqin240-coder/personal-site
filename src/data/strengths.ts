import type { Strength } from '@/types/content'

// 个人优势 / 能力 —— AI 训练师方向。icon 为符号占位，后续可替换为 SVG。
export const strengths: Strength[] = [
  {
    id: 'data',
    icon: '◆',
    title: '数据标注与质量',
    description: '制定标注规范与质检流程，用一致性指标与抽检把数据质量稳定在可用的高位。',
  },
  {
    id: 'alignment',
    icon: '▣',
    title: '模型对齐',
    description: '熟悉 RLHF / DPO 的偏好数据设计与奖励信号，在有用与无害之间找平衡。',
  },
  {
    id: 'eval',
    icon: '⌶',
    title: '评测与基准',
    description: '设计覆盖事实性、安全与拒答的评测基准，让“变好了”有数据、可复现。',
  },
  {
    id: 'prompt',
    icon: '◈',
    title: '提示工程与微调',
    description: '把提示词与微调流程工程化：模板化、可版本、可评测，团队能交接复用。',
  },
]
