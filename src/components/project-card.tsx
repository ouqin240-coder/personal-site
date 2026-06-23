'use client'

import Link from 'next/link'
import type { Project } from '@/types/content'
import { Tag } from './ui/tag'
import { useTilt } from '@/hooks/use-tilt'

interface ProjectCardProps {
  project: Project
  index: number
}

// 项目大卡片（DESIGN.md §6）：固定比例封面 + 标题 + 类别/年份 + 标签。
// 高表现：hover 上浮 + 阴影 + 封面放大 + 克制的指针视差倾斜（仅精确指针设备）。
export function ProjectCard({ project, index }: ProjectCardProps) {
  const tilt = useTilt(5)
  const coverStyle = project.image
    ? { backgroundImage: `url(${project.image})` }
    : { backgroundImage: project.cover }

  return (
    <Link
      href={`/projects/${project.id}`}
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
      className="group block overflow-hidden rounded-card border border-glass-line bg-glass [transform-style:preserve-3d] backdrop-blur-md transition-[transform,box-shadow] duration-[250ms] ease-[var(--ease-out)] hover:shadow-[0_30px_60px_rgba(0,0,0,0.45)]"
    >
      <div
        className="relative aspect-[4/3] bg-cover bg-center transition-transform duration-[600ms] ease-[var(--ease-out)] group-hover:scale-[1.02]"
        style={coverStyle}
      >
        <span className="absolute left-[18px] top-4 font-mono text-sm font-bold text-black/70">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-[clamp(1.5rem,2.6vw,2.1rem)] font-bold leading-[1.05] tracking-[-0.02em] transition-colors duration-[400ms] group-hover:text-accent">
            {project.title}
          </h3>
          <span className="shrink-0 font-mono text-[0.74rem] text-accent">{project.year}</span>
        </div>
        <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-muted">{project.summary}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>
    </Link>
  )
}
