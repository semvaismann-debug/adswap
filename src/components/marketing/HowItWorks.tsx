import Reveal from './Reveal'
import { Megaphone, Search, MessagesSquare, BadgeCheck } from 'lucide-react'

const STEPS = [
  {
    n: '01',
    icon: Megaphone,
    title: 'Добавьте рекламу',
    text: 'Опишите свой сайт или канал: ниша, аудитория, география. Это займёт пару минут.',
  },
  {
    n: '02',
    icon: Search,
    title: 'Найдите партнёра',
    text: 'Фильтруйте каталог по категориям и запросу — карточки равных по силе партнёров.',
  },
  {
    n: '03',
    icon: MessagesSquare,
    title: 'Договоритесь в чате',
    text: 'Прямой чат внутри сделки: формат, сроки, условия. Без менеджеров и наценок.',
  },
  {
    n: '04',
    icon: BadgeCheck,
    title: 'Обменяйтесь и оцените',
    text: 'Разместите рекламу друг у друга и оставьте отзыв — рейтинг работает на вас.',
  },
]

export default function HowItWorks() {
  return (
    <section className="bg-surface-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <Reveal className="text-center mb-12 sm:mb-16">
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-fg mb-4">
            Как работает <span className="text-gradient-lime-pink">AdSwap</span>
          </h2>
          <p className="text-fg-400 text-sm sm:text-base max-w-xl mx-auto">
            Четыре шага — от карточки до взаимного размещения. Никаких тендеров и брифов.
          </p>
        </Reveal>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Соединительная линия для десктопа */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[52px] left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-lime via-pink to-lime opacity-60"
          />
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 120}>
              <div className="group relative card h-full p-6 hover:shadow-lift hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-[68px] h-[68px] rounded-2xl bg-tile flex items-center justify-center group-hover:bg-lime group-hover:shadow-lime transition-all duration-300">
                    <s.icon
                      size={28}
                      className="text-lime group-hover:text-ink transition-colors duration-300"
                    />
                  </div>
                  <span className="font-display text-3xl font-bold text-surface-3 group-hover:text-lime-soft transition-colors duration-300 select-none">
                    {s.n}
                  </span>
                </div>
                <h3 className="font-semibold text-fg mb-2">{s.title}</h3>
                <p className="text-sm text-fg-400 leading-relaxed">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
