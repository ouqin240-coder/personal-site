'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { navLinks, site } from '@/lib/site'

// 方向 A：极简克制（ForAI 气质）。
// 滚动变实底毛玻璃 + active 居中展开的青色短下划线 + 移动端菜单；全栏仅一处强调色。
const PRIMARY_LINKS = navLinks.slice(0, 4) // 首页 / 关于 / 作品 / 文章

export function NavBar() {
  const pathname = usePathname()
  const [first, second] = site.name.split(' ')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // 路由变化时收起移动端菜单
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-[400ms] ease-[var(--ease-out)] ${
        scrolled
          ? 'border-b border-line bg-bg/80 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-6 px-[var(--gutter)] py-4">
        <Link href="/" className="text-base font-bold tracking-tight text-ink">
          {first} {second}
        </Link>

        <div className="flex items-center gap-[clamp(16px,2vw,28px)]">
          <nav aria-label="主导航" className="hidden items-center gap-[clamp(16px,2vw,28px)] md:flex">
            {PRIMARY_LINKS.map((link) => {
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`group relative py-1 font-mono text-[0.72rem] uppercase tracking-[0.1em] transition-colors duration-[400ms] ease-[var(--ease-out)] ${
                    active ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {link.label}
                  {/* 居中展开的短下划线：active 展开，hover 半展开 */}
                  <span
                    aria-hidden
                    className={`absolute -bottom-0.5 left-1/2 h-0.5 -translate-x-1/2 bg-accent transition-[width] duration-[400ms] ease-[var(--ease-out)] ${
                      active ? 'w-3.5' : 'w-0 group-hover:w-2'
                    }`}
                  />
                </Link>
              )
            })}
          </nav>

          <Link
            href="/contact"
            aria-current={pathname === '/contact' ? 'page' : undefined}
            className={`rounded-full border px-[18px] py-[9px] font-mono text-[0.72rem] uppercase tracking-[0.1em] transition-[border-color,transform,color] duration-[400ms] ease-[var(--ease-out)] hover:-translate-y-px hover:border-accent ${
              pathname === '/contact' ? 'border-accent text-ink' : 'border-glass-line text-ink'
            }`}
          >
            联系
          </Link>

          {/* 移动端菜单按钮 */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? '关闭菜单' : '打开菜单'}
            className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-muted transition-colors duration-[400ms] hover:text-ink md:hidden"
          >
            {open ? '关闭' : '菜单'}
          </button>
        </div>
      </div>

      {/* 移动端下拉 */}
      {open && (
        <nav
          aria-label="移动端导航"
          className="border-t border-line bg-bg/95 px-[var(--gutter)] py-2 backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col">
            {navLinks.slice(1).map((link) => {
              const active = pathname === link.href
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={`block border-b border-line py-3 font-mono text-sm uppercase tracking-[0.08em] transition-colors duration-[400ms] last:border-b-0 ${
                      active ? 'text-accent' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </header>
  )
}
