import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { projects } from '@/data/projects'
import { Tag } from '@/components/ui/tag'
import { DetailFooter } from '@/components/detail-footer'

interface Params {
  params: Promise<{ id: string }>
}

// 预生成所有项目详情页（静态）。
export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params
  const project = projects.find((p) => p.id === id)
  if (!project) return {}
  return { title: project.title, description: project.summary }
}

// 项目详情页：封面 + 标题/元信息 + 角色 + 正文 + 结果 + 标签。
export default async function ProjectDetailPage({ params }: Params) {
  const { id } = await params
  const project = projects.find((p) => p.id === id)
  if (!project) notFound()

  const cover = project.image ? { backgroundImage: `url(${project.image})` } : { background: project.cover }

  // 其他项目（最多 3 个），用于文末推荐
  const others = projects.filter((p) => p.id !== project.id).slice(0, 3)

  return (
    <article className="mx-auto max-w-[860px] px-[var(--gutter)] py-[var(--section-pad)]">
      <header className="mt-2">
        <p className="label mb-5 text-accent">{project.category}</p>
        <h1 className="max-w-[18ch] text-[clamp(2.2rem,5.5vw,3.8rem)] font-extrabold leading-[1.04] tracking-[-0.03em]">
          {project.title}
        </h1>
        <p className="mt-6 max-w-[56ch] text-[clamp(1.05rem,1.4vw,1.2rem)] leading-relaxed text-ink/85">
          {project.summary}
        </p>
      </header>

      {/* 概览信息条 */}
      <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-line py-6 sm:grid-cols-3">
        <div>
          <dt className="label mb-1.5">年份</dt>
          <dd className="font-mono text-sm text-ink">{project.year}</dd>
        </div>
        <div>
          <dt className="label mb-1.5">类别</dt>
          <dd className="font-mono text-sm text-ink">{project.category}</dd>
        </div>
        {project.role && (
          <div className="col-span-2 sm:col-span-1">
            <dt className="label mb-1.5">角色</dt>
            <dd className="font-mono text-sm text-ink">{project.role}</dd>
          </div>
        )}
      </dl>

      <div
        className="mt-10 aspect-[16/9] w-full rounded-card border border-glass-line bg-cover bg-center"
        style={cover}
        aria-hidden
      />

      {/* 正文：首段作为导语放大，其余正常 */}
      <div className="mt-12">
        {project.content.map((para, i) =>
          i === 0 ? (
            <p
              key={i}
              className="mb-7 text-[clamp(1.15rem,1.6vw,1.4rem)] font-medium leading-[1.7] text-ink"
            >
              {para}
            </p>
          ) : (
            <p key={i} className="mb-6 leading-[1.9] text-ink/80">
              {para}
            </p>
          ),
        )}
      </div>

      {project.outcomes && project.outcomes.length > 0 && (
        <section className="mt-14 border-t border-line pt-10">
          <p className="label mb-6">成果 ／ Outcomes</p>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {project.outcomes.map((o, i) => (
              <li
                key={o}
                className="flex items-baseline gap-3 rounded-sm border border-glass-line bg-glass p-4"
              >
                <span className="font-mono text-[0.72rem] text-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-sm leading-relaxed text-ink/85">{o}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-12 flex flex-wrap gap-2 border-t border-line pt-8">
        {project.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>

      <DetailFooter
        moreLabel="其他项目 ／ More work"
        items={others.map((p) => ({
          href: `/projects/${p.id}`,
          title: p.title,
          subtitle: p.category,
        }))}
        backHref="/projects"
        backLabel="← 返回全部项目"
      />
    </article>
  )
}
