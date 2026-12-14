'use client'

import { useEffect, useRef } from 'react'

type Flake = {
  x: number
  y: number
  r: number
  vy: number
  vx: number
  sway: number
  phase: number
  opacity: number
}

/** Снег на весь сайт в новогоднем окне (20 декабря — 10 января). Вне окна не рендерится. */
export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const now = new Date()
    const inWindow =
      (now.getMonth() === 11 && now.getDate() >= 10) || // 10–31 декабря
      (now.getMonth() === 0 && now.getDate() <= 10) // 1–10 января
    if (!inWindow) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const DPR = Math.min(2, window.devicePixelRatio || 1)
    let raf = 0
    let W = 0
    let H = 0

    const resize = () => {
      W = window.innerWidth
      H = window.innerHeight
      canvas.width = W * DPR
      canvas.height = H * DPR
      canvas.style.width = `${W}px`
      canvas.style.height = `${H}px`
    }
    resize()
    window.addEventListener('resize', resize)

    const flakes: Flake[] = Array.from({ length: 88 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: 0.8 + Math.random() * 2.4,
      vy: 0.3 + Math.random() * 0.75,
      vx: (Math.random() - 0.5) * 0.25,
      sway: 0.4 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.35 + Math.random() * 0.55,
    }))

    let t = 0
    const draw = () => {
      t += 0.008
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      flakes.forEach((f) => {
        f.y += f.vy
        f.x += f.vx + Math.sin(t * 2 + f.phase) * f.sway * 0.35
        if (f.y > H + 6) {
          f.y = -6
          f.x = Math.random() * W
        }
        if (f.x > W + 6) f.x = -6
        if (f.x < -6) f.x = W + 6
        ctx.beginPath()
        ctx.arc(f.x * DPR, f.y * DPR, f.r * DPR, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`
        ctx.fill()
      })
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5]"
    />
  )
}
