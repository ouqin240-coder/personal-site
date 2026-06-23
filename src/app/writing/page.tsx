import type { Metadata } from 'next'
import { ArticleCard } from '@/components/article-card'
import { Reveal } from '@/components/reveal'
import { articles } from '@/data/writing'

export const metadata: Metadata = {
  title: '文章',
  description: '森 YUKI 关于设计方法、印刷工艺与独立实践的写作。',
}

// 文章页：文章清单。
export default function WritingPage() {
  return (
    <div className="mx-auto max-w-[1320px] px-[var(--gutter)] py-[var(--section-pad)]">
      <header className="mb-[clamp(40px,6vh,72px)]">
        <p className="label mb-6">Writing</p>
        <h1 className="max-w-[20ch] text-[clamp(2.4rem,6vw,4.5rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
          关于 AI 训练的思考
        </h1>
        <p className="mt-6 max-w-[52ch] text-muted">
          训练模型之外，我也写一点东西——数据、对齐、评测，以及怎么让模型既聪明又可信
        </p>
      </header>

      <Reveal className="border-t border-line">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </Reveal>
    </div>
  )
}
