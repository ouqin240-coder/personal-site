import type { Metadata } from 'next'
import { SectionHeading } from '@/components/ui/section-heading'
import { StrengthsGrid } from '@/components/strengths-grid'
import { Stat } from '@/components/ui/stat'
import { ButtonLink } from '@/components/ui/button-link'
import { profile } from '@/data/profile'

export const metadata: Metadata = {
  title: '关于',
  description: profile.intro,
}

// 关于页：人物图 + 介绍 + 联系方式 + 数据指标 + 能力。
export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1320px] px-[var(--gutter)] py-[var(--section-pad)]">
      <header className="mb-[clamp(48px,8vh,90px)]">
        <p className="label mb-6">About</p>
        <h1 className="max-w-[18ch] text-[clamp(2.4rem,6vw,4.5rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
          {profile.name}，{profile.role}
        </h1>
      </header>

      <div className="grid grid-cols-1 items-stretch gap-[clamp(32px,5vw,80px)] md:grid-cols-[0.85fr_1.15fr]">
        {/* 人物图占位：放入 public/portrait.jpg 后用背景图替换 */}
        <div
          role="img"
          aria-label={`${profile.name} 的照片`}
          className="relative min-h-[360px] overflow-hidden rounded-card border border-glass-line bg-elevated bg-cover bg-center"
          style={{ backgroundImage: `url(${profile.portrait})` }}
        >
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(155deg, color-mix(in srgb, var(--accent) 30%, transparent), transparent 60%)',
            }}
          />
          <span className="absolute bottom-4 left-[18px] rounded-full bg-overlay px-3 py-1.5 font-mono text-[0.72rem] tracking-[0.1em] backdrop-blur-sm">
            {profile.name}
          </span>
        </div>

        <div className="flex flex-col justify-center">
          <h2 className="mb-5 max-w-[22ch] text-[clamp(1.5rem,2.6vw,2.1rem)] font-bold leading-[1.25] tracking-[-0.02em]">
            {profile.aboutHeadline}
          </h2>
          {profile.aboutBody.map((para, i) => (
            <p key={i} className="mb-4 max-w-[50ch] text-muted">
              {para}
            </p>
          ))}

          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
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
        </div>
      </div>

      <dl className="mt-[clamp(40px,6vh,72px)] grid grid-cols-2 gap-[clamp(16px,2vw,28px)] border-t border-line pt-[clamp(32px,5vh,56px)] md:grid-cols-4">
        {profile.stats.map((stat) => (
          <Stat key={stat.label} {...stat} />
        ))}
      </dl>

      <section className="mt-[var(--section-pad)]">
        <SectionHeading title="我能做什么" meta="核心能力" />
        <StrengthsGrid />
      </section>

      <div className="mt-[clamp(48px,8vh,90px)]">
        <ButtonLink href="/contact" variant="primary">
          一起合作 ↗
        </ButtonLink>
      </div>
    </div>
  )
}
