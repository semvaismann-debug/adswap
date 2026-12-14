import Link from 'next/link'
import { Zap, ArrowDownRight, ArrowUpRight, Repeat } from 'lucide-react'

type HeroProps = {
  isAuthenticated: boolean
}

export default function Hero({ isAuthenticated }: HeroProps) {
  return (
    <section className="hero-mesh relative overflow-hidden">
      {/* Луна — появляется в тёмной теме */}
      <div className="moon" aria-hidden="true" />
      {/* Восходящее солнце — в светлой теме */}
      <div className="sunrise" aria-hidden="true" />
      {/* Мерцающие звёзды — в тёмной теме */}
      <div className="starfield" aria-hidden="true" />
      {/* Северное сияние — в тёмной теме */}
      <div className="aurora" aria-hidden="true" />

      {/* Анимированные пастельные блобы */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-24 w-[28rem] h-[28rem] rounded-full bg-pink-soft/70 blur-3xl animate-blob" />
        <div className="absolute -top-24 right-0 w-[26rem] h-[26rem] rounded-full bg-lime-soft/80 blur-3xl animate-blob [animation-delay:-6s]" />
        <div className="absolute bottom-0 left-1/3 w-[22rem] h-[22rem] rounded-full bg-[#FFE9DB]/70 blur-3xl animate-blob [animation-delay:-3s]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="max-w-3xl mx-auto text-center">
          <div className="chip bg-surface/80 backdrop-blur border border-line text-fg-600 mb-6 shadow-soft animate-pop">
            <Zap size={13} className="text-lime-dark" />
            Обмен рекламой и взаимный пиар — напрямую
          </div>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.08] tracking-tight text-fg mb-6">
            Реклама без бюджета:{' '}
            <span className="text-gradient-lime-pink">обменяйтесь</span> аудиторией
          </h1>

          <p className="text-base sm:text-lg text-fg-400 max-w-2xl mx-auto mb-8 leading-relaxed">
            AdSwap — витрина, где блогеры, каналы и сайты находят партнёров по нише
            и размеру аудитории. Договаривайтесь напрямую: бартер или оплата,
            <span className="text-fg font-semibold"> 0 ₽ комиссии</span>.
          </p>

          <div className="flex flex-wrap gap-3 justify-center mb-12">
            <Link href={isAuthenticated ? '/sites/add' : '/auth'} className="btn-accent px-7 py-3.5 text-base">
              {isAuthenticated ? 'Добавить рекламу' : 'Начать бесплатно'}
              <ArrowUpRight size={17} />
            </Link>
            <a href="#catalog" className="btn-secondary px-7 py-3.5 text-base">
              Смотреть каталог
              <ArrowDownRight size={17} />
            </a>
          </div>

          {/* Декоративная «сделка»: две карточки меняются местами */}
          <div className="relative inline-flex items-center gap-4 sm:gap-8 select-none" aria-hidden="true">
            <div className="card w-36 sm:w-44 p-4 text-left animate-floaty hover:rotate-3 transition-transform duration-500">
              <div className="w-9 h-9 rounded-xl bg-pink-soft flex items-center justify-center text-lg mb-2">👟</div>
              <div className="text-xs font-semibold text-fg truncate">Шорты и кроссовки</div>
              <div className="text-[10px] text-fg-400">аудитория 10 000/мес</div>
            </div>
            <div className="flex flex-col items-center gap-1 text-fg-400">
              <Repeat size={18} className="rotate-90 sm:rotate-0 text-lime-dark" />
              <span className="text-[10px] uppercase tracking-widest font-medium hidden sm:block">swap</span>
            </div>
            <div className="card w-36 sm:w-44 p-4 text-left animate-floaty [animation-delay:-2.2s] hover:-rotate-3 transition-transform duration-500">
              <div className="w-9 h-9 rounded-xl bg-lime-soft flex items-center justify-center text-lg mb-2">👠</div>
              <div className="text-xs font-semibold text-fg truncate">Туфли и сумки</div>
              <div className="text-[10px] text-fg-400">аудитория 8 000/мес</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
