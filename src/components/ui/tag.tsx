import type { ReactNode } from 'react'

interface TagProps {
  children: ReactNode
  /** dot=true 时左侧加强调色圆点，用于“在接洽/开放档期”等状态。 */
  dot?: boolean
}

// Tag / Badge（DESIGN.md §7）：pill 描边、透明底、mono 文字；仅描边或单点，不堆色块。
export function Tag({ children, dot }: TagProps) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-glass-line px-3 py-[6px] font-mono text-[0.7rem] tracking-[0.04em] text-muted">
      {dot && <span className="size-1.5 rounded-full bg-accent" aria-hidden />}
      {children}
    </span>
  )
}
