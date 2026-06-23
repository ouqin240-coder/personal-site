import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { articles } from '@/data/writing'
import { DetailFooter } from '@/components/detail-footer'

interface Params {
  params: Promise<{ id: string }>
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })
}

// 预生成所有文章详情页（静态）。
export function generateStaticParams() {
  return articles.map((a) => ({ id: a.id }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params
  const article = articles.find((a) => a.id === id)
  if (!article) return {}
  return { title: article.title, description: article.excerpt }
}

// 文章详情页：元信息 + 标题 + 摘要 + 正文。
export default async function ArticleDetailPage({ params }: Params) {
  const { id } = await params
  const article = articles.find((a) => a.id === id)
  if (!article) notFound()

  // 其他文章（最多 3 篇），用于文末推荐
  const others = articles.filter((a) => a.id !== article.id).slice(0, 3)

  return (
    <article className="mx-auto max-w-[720px] px-[var(--gutter)] py-[var(--section-pad)]">
      <header className="mt-2">
        <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-muted">
          <span className="text-accent">{article.category}</span>
          <span>{formatDate(article.date)}</span>
          <span>· {article.readingTime}</span>
        </div>
        <h1 className="text-[clamp(2rem,5vw,3.4rem)] font-extrabold leading-[1.12] tracking-[-0.03em]">
          {article.title}
        </h1>
        <p className="mt-6 text-[clamp(1.15rem,1.6vw,1.4rem)] leading-relaxed text-muted">
          {article.excerpt}
        </p>
      </header>

      {/* 正文：首段导语放大，其余正常；正文宽度收窄到舒适阅读区 */}
      <div className="mt-10 border-t border-line pt-10">
        {article.content.map((para, i) =>
          i === 0 ? (
            <p
              key={i}
              className="mb-7 text-[clamp(1.15rem,1.5vw,1.35rem)] font-medium leading-[1.75] text-ink"
            >
              {para}
            </p>
          ) : (
            <p key={i} className="mb-6 text-[1.05rem] leading-[1.95] text-ink/80">
              {para}
            </p>
          ),
        )}
      </div>

      <DetailFooter
        moreLabel="其他文章 ／ More writing"
        items={others.map((a) => ({
          href: `/writing/${a.id}`,
          title: a.title,
          subtitle: a.category,
        }))}
        backHref="/writing"
        backLabel="← 返回全部文章"
      />
    </article>
  )
}
