/**
 * Tiny sparkles that follow the mouse. Off on touch screens and when the
 * visitor prefers reduced motion.
 */
import { useEffect, useRef } from 'react'

const COLORS = ['#ffffff', '#bfe7d6', '#cfe9fb', '#f7b6c2', '#ffe3a3']

export function SparkleTrail() {
  const layer = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || matchMedia('(pointer: coarse)').matches) return
    let last = 0
    const onMove = (e: PointerEvent) => {
      const now = performance.now()
      if (now - last < 45 || !layer.current) return
      last = now
      const s = document.createElement('span')
      const size = 6 + Math.random() * 8
      s.textContent = '✦'
      Object.assign(s.style, {
        position: 'fixed',
        left: `${e.clientX + (Math.random() - 0.5) * 14}px`,
        top: `${e.clientY + (Math.random() - 0.5) * 14}px`,
        fontSize: `${size}px`,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        textShadow: '0 0 6px rgba(255,255,255,0.9)',
        pointerEvents: 'none',
        animation: 'sparkle 0.9s ease-out forwards',
      })
      layer.current.appendChild(s)
      setTimeout(() => s.remove(), 900)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return <div ref={layer} aria-hidden className="pointer-events-none fixed inset-0 z-[60]" />
}
