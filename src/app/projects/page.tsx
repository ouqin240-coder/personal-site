import type { Metadata } from 'next'
import { SectionHeading } from '@/components/ui/section-heading'
import { ProjectCard } from '@/components/project-card'
import { Reveal } from '@/components/reveal'
import { projects } from '@/data/projects'

export const metadata: Metadata = {
  title: '作品',
  description: '森 YUKI 的精选设计项目：品牌识别、印刷物、网页与展览视觉。',
}

// 作品页：全部项目大卡片网格。
export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-[1320px] px-[var(--gutter)] py-[var(--section-pad)]">
      <header className="mb-[clamp(40px,6vh,72px)]">
        <p className="label mb-6">Works</p>
        <h1 className="max-w-[20ch] text-[clamp(2.4rem,6vw,4.5rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
          精选项目，2023—2026
        </h1>
        <p className="mt-6 max-w-[52ch] text-muted">
          围绕数据、对齐与评测的部分实践，记录于此
        </p>
      </header>

      <SectionHeading title="全部项目" meta={`${projects.length} 个`} />
      <Reveal className="grid grid-cols-1 gap-[clamp(20px,2.4vw,34px)] md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </Reveal>
    </div>
  )
}
