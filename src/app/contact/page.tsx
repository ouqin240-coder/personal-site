import type { Metadata } from 'next'
import { profile } from '@/data/profile'
import { site } from '@/lib/site'
import { Tag } from '@/components/ui/tag'

export const metadata: Metadata = {
  title: '联系',
  description: `想合作？通过 ${site.email} 联系 ${site.name}。`,
}

// 联系页：整屏收尾，超大 CTA（点击/悬停变色）+ 联系方式 + 社交。
export default function ContactPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-[1320px] flex-col justify-center px-[var(--gutter)] py-[var(--section-pad)]">
      <div className="mb-7">
        <Tag dot>开放新项目合作</Tag>
      </div>
      <p className="label mb-6">有项目想聊？</p>

      <a
        href={`mailto:${site.email}`}
        className="inline-block max-w-[14ch] text-[clamp(2.6rem,12vw,9rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-ink transition-[color,text-shadow] duration-[400ms] ease-[var(--ease-out)] hover:text-accent hover:[text-shadow:5px_5px_0_var(--accent-2)] focus-visible:text-accent focus-visible:[text-shadow:5px_5px_0_var(--accent-2)]"
      >
        Say Hi,无需对齐 ↗
      </a>

      <p className="mt-8 font-mono text-sm tracking-[0.06em] text-muted">{site.email}</p>

      <dl className="mt-[clamp(40px,6vh,72px)] flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-8">
        {profile.contacts.map((c) => (
          <div key={c.label} className="flex flex-col gap-1">
            <dt className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-muted">
              {c.label}
            </dt>
            <dd>
              {c.href ? (
                <a href={c.href} className="transition-colors duration-[400ms] hover:text-accent">
                  {c.value}
                </a>
              ) : (
                c.value
              )}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 flex flex-wrap gap-3">
        {profile.socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            className="rounded-full border border-glass-line px-4 py-2 font-mono text-[0.74rem] uppercase tracking-[0.08em] text-muted transition-[color,border-color] duration-[400ms] hover:border-accent hover:text-ink"
          >
            {s.label}
          </a>
        ))}
      </div>
    </div>
  )
}
