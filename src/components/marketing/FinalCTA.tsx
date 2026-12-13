import Link from 'next/link'
import Reveal from './Reveal'
import { ArrowUpRight, Zap } from 'lucide-react'

type FinalCTAProps = {
  isAuthenticated: boolean
}

export default function FinalCTA({ isAuthenticated }: FinalCTAProps) {
  return (
    <section className="hero-mesh relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -bottom-40 left-1/4 w-[30rem] h-[30rem] rounded-full bg-pink-soft/60 blur-3xl animate-blob" />
        <div className="absolute -top-32 right-1/4 w-[26rem] h-[26rem] rounded-full bg-lime-soft/70 blur-3xl animate-blob [animation-delay:-8s]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
        <Reveal>
          <div className="chip bg-white/80 backdrop-blur border border-ink-100 text-ink-600 mb-6 shadow-soft">
            <Zap size={13} className="text-lime-dark" />
            Каталог только открывается — сейчас проще всех попасть в топ
          </div>
          <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-ink leading-tight mb-5">
            Готовы попробовать <span className="text-gradient-lime-pink">AdSwap?</span>
          </h2>
          <p className="text-ink-400 text-sm sm:text-base max-w-xl mx-auto mb-8">
            Добавьте свою площадку за пару минут и найдите первого партнёра уже сегодня.
            Бесплатно и без комиссии — навсегда.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href={isAuthenticated ? '/sites/add' : '/auth'} className="btn-accent px-8 py-4 text-base">
              {isAuthenticated ? 'Добавить рекламу' : 'Создать аккаунт'}
              <ArrowUpRight size={18} />
            </Link>
            <a href="#catalog" className="btn-secondary px-8 py-4 text-base">
              Каталог площадок
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
