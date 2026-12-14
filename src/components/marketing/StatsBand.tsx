import CountUp from './CountUp'
import Reveal from './Reveal'
import { ShieldCheck, MessagesSquare, PiggyBank, Handshake } from 'lucide-react'

type StatsBandProps = {
  /** общее число карточек в каталоге */
  totalSites: number
}

export default function StatsBand({ totalSites }: StatsBandProps) {
  const stats = [
    { value: totalSites, label: 'карточек в каталоге', suffix: '', raw: false },
    { value: 0, label: 'рублей комиссии', suffix: ' ₽', raw: true },
    { value: 100, label: '% сделок напрямую', suffix: '', raw: false },
  ]

  return (
    <section className="bg-ink text-white relative overflow-hidden">
      {/* Сугробы на верхней кромке полосы (в тёмной теме) */}
      <div className="stats-drift" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <Reveal className="grid grid-cols-1 sm:grid-cols-3 gap-10 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-display text-4xl sm:text-6xl font-bold text-lime mb-2">
                {s.raw ? (
                  s.suffix === ' ₽' ? '0 ₽' : s.value
                ) : (
                  <CountUp to={s.value} suffix={s.suffix} />
                )}
              </div>
              <div className="text-xs sm:text-sm text-white/60 uppercase tracking-[0.18em] font-medium">
                {s.label}
              </div>
            </div>
          ))}
        </Reveal>

        <Reveal delay={200} className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-white/70">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck size={16} className="text-lime" /> Отзывы и рейтинг после каждой сделки
          </span>
          <span className="inline-flex items-center gap-2">
            <MessagesSquare size={16} className="text-lime" /> Чат внутри каждой сделки
          </span>
          <span className="inline-flex items-center gap-2">
            <PiggyBank size={16} className="text-lime" /> Новичкам — от 1 000 визитов
          </span>
          <span className="inline-flex items-center gap-2">
            <Handshake size={16} className="text-lime" /> Бартер или оплата — решаете вы
          </span>
        </Reveal>
      </div>
    </section>
  )
}
