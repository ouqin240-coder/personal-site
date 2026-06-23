'use client'

import { useEffect, useRef, useState } from 'react'

// 数字滚动计数：进入视口时从 0 滚到目标值（仅当值是纯数字时）。
// 尊重 prefers-reduced-motion 与非数字值（直接显示）。
export function CountUp({ value, duration = 1100 }: { value: string; duration?: number }) {
  const target = Number(value)
  const isNumeric = value.trim() !== '' && !Number.isNaN(target)
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(isNumeric ? 0 : value)

  useEffect(() => {
    if (!isNumeric) return
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(target)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - p, 3)
          setDisplay(Math.round(target * eased))
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [isNumeric, target, duration])

  return <span ref={ref}>{display}</span>
}
