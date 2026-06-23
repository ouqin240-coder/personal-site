import { strengths } from '@/data/strengths'

// 个人优势卡片网格，Home 与 About 共用。
export function StrengthsGrid() {
  return (
    <div className="grid grid-cols-1 gap-[clamp(18px,2vw,28px)] sm:grid-cols-2 lg:grid-cols-4">
      {strengths.map((item) => (
        <article
          key={item.id}
          className="rounded-card border border-glass-line bg-glass p-7 backdrop-blur-md transition-[transform,border-color] duration-[400ms] ease-[var(--ease-out)] hover:-translate-y-1.5 hover:border-accent"
        >
          <span
            aria-hidden
            className="mb-5 inline-flex size-12 items-center justify-center rounded-sm border border-glass-line text-xl text-accent"
          >
            {item.icon}
          </span>
          <h3 className="mb-2 text-xl font-bold tracking-[-0.01em]">{item.title}</h3>
          <p className="text-sm leading-relaxed text-muted">{item.description}</p>
        </article>
      ))}
    </div>
  )
}
