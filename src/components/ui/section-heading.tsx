import type { ReactNode } from 'react'

interface SectionHeadingProps {
  title: ReactNode
  meta?: string
  eyebrow?: string
}

// 复用区块标题：可选 eyebrow + 标题 + 右侧 meta，统一各 section 头部。
export function SectionHeading({ title, meta, eyebrow }: SectionHeadingProps) {
  return (
    <div className="mb-[clamp(30px,5vh,56px)] border-t border-line pt-6">
      {eyebrow && <p className="label mb-3">{eyebrow}</p>}
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="text-[clamp(1.8rem,4vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.02em]">
          {title}
        </h2>
        {meta && (
          <span className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-muted">
            {meta}
          </span>
        )}
      </div>
    </div>
  )
}
