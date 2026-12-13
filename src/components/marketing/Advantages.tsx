import Reveal from './Reveal'
import { GitCompareArrows, Ban, Wallet, Filter, Star, Rocket } from 'lucide-react'

const ADVANTAGES = [
  {
    icon: Ban,
    title: 'Ноль комиссии',
    text: 'Платформа не берёт процент со сделок — ни сейчас, ни потом. Всё бесплатно.',
  },
  {
    icon: GitCompareArrows,
    title: 'Равный обмен',
    text: 'Находите партнёров с сопоставимой аудиторией: шорты меняются на туфли, блоги на медиа.',
  },
  {
    icon: Wallet,
    title: 'Без рекламного бюджета',
    text: 'Бартер вместо закупок: вы показываете чужую рекламу, партнёр — вашу. Обе стороны в плюсе.',
  },
  {
    icon: Filter,
    title: 'Точный подбор',
    text: 'Фильтры по категории, поиску и размеру аудитории — без «мусорных» предложений.',
  },
  {
    icon: Star,
    title: 'Репутация участников',
    text: 'Рейтинг и отзывы после сделок видно на карточке — рискованных партнёров видно сразу.',
  },
  {
    icon: Rocket,
    title: 'Только включились',
    text: 'Каталог открывается — сейчас проще всех попасть в топ и собрать лучшие обмены.',
  },
]

export default function Advantages() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <Reveal className="text-center mb-12 sm:mb-16">
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-ink mb-4">
            Почему обмен — <span className="text-gradient-lime-pink">умнее закупки</span>
          </h2>
          <p className="text-ink-400 text-sm sm:text-base max-w-xl mx-auto">
            Пока другие платят за каждый показ, вы получаете ту же охватность за встречное размещение.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ADVANTAGES.map((a, i) => (
            <Reveal key={a.title} delay={(i % 3) * 110}>
              <div className="group card h-full p-6 sm:p-7 hover:shadow-lift hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-2xl bg-lime-soft flex items-center justify-center mb-5 group-hover:bg-lime transition-colors duration-300">
                  <a.icon size={22} className="text-ink" />
                </div>
                <h3 className="font-semibold text-ink mb-2">{a.title}</h3>
                <p className="text-sm text-ink-400 leading-relaxed">{a.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
