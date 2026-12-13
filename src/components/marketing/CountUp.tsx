'use client'

import { useEffect, useRef, useState } from 'react'

type CountUpProps = {
  /** конечное значение */
  to: number
  /** длительность, мс */
  duration?: number
  className?: string
  suffix?: string
}

/** Цифра, которая «докручивается» от нуля при появлении в экране. */
export default function CountUp({ to, duration = 1400, className = '', suffix = '' }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(to)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true
            const start = performance.now()
            const tick = (now: number) => {
              const progress = Math.min(1, (now - start) / duration)
              // easeOutCubic
              const eased = 1 - Math.pow(1 - progress, 3)
              setValue(Math.round(to * eased))
              if (progress < 1) requestAnimationFrame(tick)
            }
            requestAnimationFrame(tick)
            io.disconnect()
          }
        })
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [to, duration])

  return (
    <span ref={ref} className={className}>
      {value.toLocaleString('ru-RU')}
      {suffix}
    </span>
  )
}
