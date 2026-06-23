import Link from 'next/link'
import { Hero } from '@/components/hero'
import { SectionHeading } from '@/components/ui/section-heading'
import { ProjectCard } from '@/components/project-card'
import { StrengthsGrid } from '@/components/strengths-grid'
import { Reveal } from '@/components/reveal'
import { projects } from '@/data/projects'
import { profile } from '@/data/profile'

// 首页：Hero + 精选作品（前 3）+ 能力 + 关于引子 + 联系 CTA。
export default function HomePage() {
  const featured = projects.slice(0, 3)

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-[1320px] px-[var(--gutter)] py-[var(--section-pad)]">
        <Reveal>
          <SectionHeading title="精选项目" meta="2023 — 2026" eyebrow="Selected work" />
          <div className="grid grid-cols-1 gap-[clamp(20px,2.4vw,34px)] md:grid-cols-2 lg:grid-cols-3">
            {featured.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
          <div className="mt-12">
            <Link
              href="/projects"
              className="font-mono text-[0.78rem] uppercase tracking-[0.1em] text-muted underline-offset-4 transition-colors duration-[400ms] hover:text-accent hover:underline"
            >
              查看全部项目 ↗
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1320px] px-[var(--gutter)] py-[var(--section-pad)]">
        <Reveal>
          <SectionHeading title="我能做什么" meta="核心能力" eyebrow="What I do" />
          <StrengthsGrid />
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1320px] px-[var(--gutter)] py-[var(--section-pad)]">
        <Reveal className="border-t border-line pt-[clamp(36px,6vh,70px)]">
          <p className="label mb-6">About</p>
          <p className="max-w-[24ch] text-[clamp(1.8rem,4vw,3.2rem)] font-bold leading-[1.1] tracking-[-0.03em]">
            {profile.aboutHeadline}
          </p>
          <div className="mt-8">
            <Link
              href="/about"
              className="font-mono text-[0.78rem] uppercase tracking-[0.1em] text-muted underline-offset-4 transition-colors duration-[400ms] hover:text-accent hover:underline"
            >
              更多关于我 ↗
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
