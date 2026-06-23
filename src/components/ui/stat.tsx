import type { Stat as StatType } from '@/types/content'
import { CountUp } from './count-up'

// 数据指标单元：大号数字（进入视口滚动计数）+ 后缀 + 标签。
export function Stat({ value, suffix, label }: StatType) {
  return (
    <div>
      <p className="text-[clamp(2.4rem,5vw,3.6rem)] font-extrabold leading-none tracking-[-0.03em] text-ink">
        <CountUp value={value} />
        <span className="ml-0.5 text-[0.4em] text-muted">{suffix}</span>
      </p>
      <p className="mt-2 font-mono text-[0.72rem] uppercase tracking-[0.08em] text-muted">{label}</p>
    </div>
  )
}
