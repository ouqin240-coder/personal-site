'use client'

import { useCallback, useRef } from 'react'

// 克制的指针视差倾斜（≤ maxTilt 度）。仅精确指针设备启用，触屏与 reduced-motion 关闭。
export function useTilt(maxTilt = 5) {
  const frame = useRef(0)

  const enabled = useCallback(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return (
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
  }, [])

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (!enabled()) return
      const el = e.currentTarget
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      cancelAnimationFrame(frame.current)
      frame.current = requestAnimationFrame(() => {
        el.style.transform = `perspective(900px) rotateY(${(px - 0.5) * maxTilt * 2}deg) rotateX(${-(py - 0.5) * maxTilt * 2}deg) translateY(-4px)`
      })
    },
    [enabled, maxTilt],
  )

  const onPointerLeave = useCallback((e: React.PointerEvent<HTMLElement>) => {
    cancelAnimationFrame(frame.current)
    e.currentTarget.style.transform = ''
  }, [])

  return { onPointerMove, onPointerLeave }
}
