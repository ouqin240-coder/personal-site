import Link from 'next/link'
import type { ReactNode } from 'react'

type Variant = 'solid' | 'primary' | 'secondary' | 'ghost'

interface ButtonLinkProps {
  href: string
  children: ReactNode
  variant?: Variant
  external?: boolean
}

// 三档按钮（DESIGN.md §5）：primary 描边强调主色 / secondary 中性描边 / ghost 文字链接。
const base =
  'inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] transition-[transform,border-color,color,filter] duration-[400ms] ease-[var(--ease-out)] active:translate-y-0 active:duration-100'

const variants: Record<Variant, string> = {
  solid:
    'sheen rounded-full bg-accent px-[26px] py-[14px] text-bg hover:-translate-y-0.5 hover:brightness-110',
  primary:
    'sheen rounded-full border border-accent px-[26px] py-[14px] text-ink hover:-translate-y-0.5 hover:border-accent',
  secondary:
    'sheen rounded-full border border-glass-line px-[26px] py-[14px] text-ink hover:-translate-y-0.5 hover:border-accent',
  ghost: 'text-muted hover:text-ink',
}

export function ButtonLink({ href, children, variant = 'primary', external }: ButtonLinkProps) {
  const className = `${base} ${variants[variant]}`
  if (external) {
    return (
      <a href={href} className={className} target="_blank" rel="noreferrer noopener">
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  )
}
