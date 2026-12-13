'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { Sparkles, ArrowRight, PartyPopper, Gift, Clock } from 'lucide-react'

type PromoMode = 'hidden' | 'countdown' | 'active' | 'aftermath'

/** Окно акции: показываем баннер с 10 декабря по 10 января. */
function nyWindow(now: Date): PromoMode {
  const month = now.getMonth() // 11 = декабрь, 0 = январь
  const date = now.getDate()
  if (month === 11 && date >= 10) return 'countdown' // 10–31 декабря
  if (month === 0 && date === 1) return 'active' // 1 января — день акции
  if (month === 0 && date >= 2 && date <= 10) return 'aftermath' // 2–10 января
  return 'hidden'
}

function pad(n: number) {
  return String(n).padStart(2, '0')
}

/** Лёгкий конфетти на canvas — без библиотек. */
function Confetti({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!active) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const colors = ['#BFF93F', '#FFA9E9', '#FFD9F0', '#FFFFFF', '#ADDF41', '#FFE9DB']
    const DPR = Math.min(2, window.devicePixelRatio || 1)
    let raf = 0

    const resize = () => {
      canvas.width = canvas.offsetWidth * DPR
      canvas.height = canvas.offsetHeight * DPR
    }
    resize()
    window.addEventListener('resize', resize)

    const pieces = Array.from({ length: 90 }, () => ({
      x: Math.random() * canvas.width,
      y: -Math.random() * canvas.height,
      w: (5 + Math.random() * 6) * DPR,
      h: (8 + Math.random() * 8) * DPR,
      vy: (1.4 + Math.random() * 2.4) * DPR,
      vx: (Math.random() - 0.5) * 1.2 * DPR,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.22,
      color: colors[Math.floor(Math.random() * colors.length)],
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      pieces.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        p.rot += p.vr
        if (p.y > canvas.height + 20) {
          p.y = -20
          p.x = Math.random() * canvas.width
        }
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.fillStyle = p.color
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
        ctx.restore()
      })
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [active])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  )
}

export default function NewYearPromo({ isAuthenticated }: { isAuthenticated: boolean }) {
  const [now, setNow] = useState<Date | null>(null)
  const [left, setLeft] = useState({ d: 0, h: 0, m: 0, s: 0 })

  useEffect(() => {
    const tick = () => setNow(new Date())
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const mode = useMemo(() => (now ? nyWindow(now) : 'hidden'), [now])

  // Обратный отсчёт до полуночи 1 января
  useEffect(() => {
    if (!now) return
    const target = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0)
    let diff = target.getTime() - now.getTime()
    if (mode !== 'countdown') return
    setLeft({
      d: Math.floor(diff / 86_400_000),
      h: Math.floor((diff / 3_600_000) % 24),
      m: Math.floor((diff / 60_000) % 60),
      s: Math.floor((diff / 1000) % 60),
    })
  }, [now, mode])

  if (!now || mode === 'hidden') return null

  const ctaHref = isAuthenticated ? '/sites/add' : '/auth'
  const ctaText = isAuthenticated ? 'Добавить рекламу' : 'Участвовать'

  if (mode === 'countdown') {
    return (
      <section className="ny-mesh text-white relative overflow-hidden" suppressHydrationWarning>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            <div className="flex-1 text-center lg:text-left">
              <div className="chip bg-lime/15 text-lime mb-4 border border-lime/25">
                <Sparkles size={13} />
                Новогодняя акция AdSwap
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight mb-3">
                1 января — <span className="text-lime">«Новогодняя сделка»</span>
              </h2>
              <p className="text-white/70 text-sm sm:text-base max-w-xl mx-auto lg:mx-0">
                Добавьте свою рекламу в новогоднюю ночь — карточка получит праздничный бейдж
                🎄 и поднимется в самое сердце каталога. До старта осталось:
              </p>
            </div>
            <div className="flex items-center gap-2 sm:gap-3" suppressHydrationWarning>
              {[
                { v: left.d, label: 'дней' },
                { v: left.h, label: 'часов' },
                { v: left.m, label: 'минут' },
                { v: left.s, label: 'секунд' },
              ].map((u, i) => (
                <div key={u.label} className="flex items-center gap-2 sm:gap-3">
                  <div className="glass rounded-2xl px-3 py-2.5 sm:px-4 sm:py-3 text-center min-w-[64px] sm:min-w-[76px] bg-white/10 border-white/15">
                    <div className="font-display text-xl sm:text-3xl font-bold text-white tabular-nums">
                      {pad(u.v)}
                    </div>
                    <div className="text-[10px] sm:text-xs text-white/60 uppercase tracking-wider">{u.label}</div>
                  </div>
                  {i < 3 && <span className="text-lime text-xl font-display hidden sm:block">:</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (mode === 'active') {
    return (
      <section className="ny-mesh text-white relative overflow-hidden" suppressHydrationWarning>
        <Confetti active />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="flex-1 text-center lg:text-left">
              <div className="chip bg-lime text-ink mb-4 animate-pop">
                <PartyPopper size={13} />
                Акция активна только сегодня
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold leading-tight mb-3">
                С Новым годом! <span className="text-lime">«Новогодняя сделка»</span> открыта 🎄
              </h2>
              <p className="text-white/70 text-sm sm:text-base max-w-xl mx-auto lg:mx-0 mb-6">
                Каждый, кто добавит рекламу сегодня, 1 января, получает праздничный бейдж
                «Новогодняя сделка» в каталоге — и его карточку первой видят партнёры весь праздник.
              </p>
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                <Link href={ctaHref} className="btn-accent px-6 py-3 text-base">
                  <Gift size={16} />
                  {ctaText}
                </Link>
                <Link href="/#catalog" className="btn-secondary bg-white/10 border-white/20 text-white hover:bg-white/20 hover:border-white/40">
                  Смотреть каталог
                </Link>
              </div>
            </div>
            <div className="hidden lg:block w-56 rotate-6 animate-floaty select-none" aria-hidden="true">
              <div className="text-[120px] leading-none">🎄</div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  // aftermath: 2–10 января
  return (
    <section className="ny-mesh text-white relative overflow-hidden" suppressHydrationWarning>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left">
          <Clock size={18} className="text-lime flex-shrink-0" />
          <p className="text-sm sm:text-base text-white/75">
            <span className="text-white font-semibold">С Новым годом!</span> Карточки участников
            акции «Новогодняя сделка» уже светятся гирляндой в каталоге —{' '}
            <Link href="/#catalog" className="text-lime underline underline-offset-4 hover:text-lime-dark transition-colors">
              взгляните <ArrowRight size={12} className="inline" />
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
