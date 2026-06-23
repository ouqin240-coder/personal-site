import Link from 'next/link'

export interface RelatedItem {
  href: string
  title: string
  subtitle: string
}

interface DetailFooterProps {
  /** 推荐区标题，如「其他项目 ／ More work」 */
  moreLabel: string
  items: RelatedItem[]
  backHref: string
  backLabel: string
}

// 详情页通用页脚：推荐链接列表 + 返回链接。项目页与文章页共用。
export function DetailFooter({ moreLabel, items, backHref, backLabel }: DetailFooterProps) {
  return (
    <>
      {items.length > 0 && (
        <section className="mt-[var(--section-pad)]">
          <p className="label mb-6">{moreLabel}</p>
          <ul className="flex flex-col">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group flex items-baseline justify-between gap-4 border-b border-line py-5 transition-[padding] duration-[400ms] ease-[var(--ease-out)] hover:pl-3"
                >
                  <span className="flex flex-col gap-1">
                    <span className="text-[clamp(1.2rem,2.4vw,1.6rem)] font-bold tracking-[-0.02em] transition-colors duration-[400ms] group-hover:text-accent">
                      {item.title}
                    </span>
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted">
                      {item.subtitle}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-sm text-muted transition-transform duration-[400ms] ease-[var(--ease-out)] group-hover:translate-x-1 group-hover:text-accent">
                    ↗
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-12 border-t border-line pt-8">
        <Link
          href={backHref}
          className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-muted transition-colors duration-[400ms] hover:text-accent"
        >
          {backLabel}
        </Link>
      </div>
    </>
  )
}
