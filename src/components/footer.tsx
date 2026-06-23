import Link from 'next/link'
import { navLinks, site } from '@/lib/site'
import { profile } from '@/data/profile'
import { Tag } from './ui/tag'

// 全站页脚：CTA 大标题 + 状态 + 三栏信息 + 超大奶黄字署名（签名元素）。
export function Footer() {
  return (
    <footer className="border-t border-line bg-elevated/40">
      <div className="mx-auto max-w-[1320px] px-[var(--gutter)] pt-[clamp(56px,9vh,110px)] pb-8">
        {/* CTA 区 */}
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <div className="mb-6">
              <Tag dot>开放新项目合作</Tag>
            </div>
            <h2 className="max-w-[16ch] text-[clamp(2rem,5vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
              有项目？<br />
              <Link
                href="/contact"
                className="text-ink transition-colors duration-[400ms] hover:text-accent"
              >
                一起做点东西 ↗
              </Link>
            </h2>
          </div>
          <a
            href={`mailto:${site.email}`}
            className="font-mono text-sm tracking-[0.06em] text-muted transition-colors duration-[400ms] hover:text-accent"
          >
            {site.email}
          </a>
        </div>

        {/* 三栏信息 */}
        <div className="mt-[clamp(48px,8vh,90px)] grid grid-cols-2 gap-8 border-t border-line pt-10 sm:grid-cols-3">
          <div>
            <p className="label mb-4">导航</p>
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors duration-[400ms] hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label mb-4">社交</p>
            <ul className="flex flex-col gap-2">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="text-sm text-muted transition-colors duration-[400ms] hover:text-ink"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <p className="label mb-4">简介</p>
            <p className="max-w-[28ch] text-sm leading-relaxed text-muted">
              好模型，是喂出来的。我的工作是数据、对齐与评测——把杂乱语料炼成干净样本，让模型既聪明，又可信。
            </p>
          </div>
        </div>

        {/* 签名：超大奶黄字 */}
        <div className="mt-[clamp(56px,9vh,120px)]">
          <p
            aria-hidden
            className="select-none text-[clamp(2.4rem,9vw,7rem)] font-extrabold leading-none tracking-[-0.05em] text-ink/90"
          >
            YUKI ZHU
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <span className="font-mono text-[0.74rem] tracking-[0.08em] text-muted">
              © {new Date().getFullYear()} {site.name} ／ All rights reserved
            </span>
            <span className="font-mono text-[0.74rem] tracking-[0.08em] text-muted">
              Made with restraint · {profile.location}
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
