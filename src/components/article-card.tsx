import Link from 'next/link'
import type { Article } from '@/types/content'

interface ArticleCardProps {
  article: Article
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

// 文章卡片：类别 + 日期/时长 meta + 标题 + 摘要，整行可点击。
export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Link
      href={`/writing/${article.id}`}
      className="group block border-b border-line py-7 transition-[padding] duration-[400ms] ease-[var(--ease-out)] hover:pl-4"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted">
        <span className="text-accent">{article.category}</span>
        <span>{formatDate(article.date)}</span>
        <span>· {article.readingTime}</span>
      </div>
      <h3 className="mt-3 max-w-[40ch] text-[clamp(1.4rem,3vw,2rem)] font-bold leading-tight tracking-[-0.02em] transition-colors duration-[400ms] group-hover:text-accent">
        {article.title}
      </h3>
      <p className="mt-2 max-w-[56ch] text-muted">{article.excerpt}</p>
    </Link>
  )
}
