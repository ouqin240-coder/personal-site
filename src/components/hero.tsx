import { profile } from '@/data/profile'
import { ButtonLink } from './ui/button-link'
import { Tag } from './ui/tag'

// 首页 Hero：全屏，渐变氛围背景 + 大标题 + 副文 + 双 CTA。动效克制（仅静态氛围渐变）。
export function Hero() {
  return (
    <section className="relative flex min-h-[88vh] flex-col justify-center overflow-hidden px-[var(--gutter)] pt-32 pb-20">
      <div className="mx-auto w-full max-w-[1320px]">
        <div className="rise mb-7">
          <Tag dot>开放新项目合作</Tag>
        </div>
        <p className="label rise mb-6" style={{ animationDelay: '0.06s' }}>
          {profile.role} ／ {profile.location}
        </p>
        <h1
          className="unmask max-w-[16ch] text-[clamp(3rem,11vw,9rem)] font-extrabold leading-[0.9] tracking-[-0.04em]"
          style={{ animationDelay: '0.12s' }}
        >
          {profile.tagline}
        </h1>
        <p
          className="rise mt-3 font-mono text-[0.72rem] uppercase tracking-[0.4em] text-muted"
          style={{ animationDelay: '0.18s' }}
        >
          {profile.taglineSub}
        </p>
        <p
          className="rise mt-8 max-w-[46ch] text-[clamp(1.05rem,1.5vw,1.3rem)] text-ink/90"
          style={{ animationDelay: '0.24s' }}
        >
          {profile.intro}
        </p>
        <div className="rise mt-10 flex flex-wrap gap-3" style={{ animationDelay: '0.3s' }}>
          <ButtonLink href="/projects" variant="primary">
            查看项目
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            联系我 ↗
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
