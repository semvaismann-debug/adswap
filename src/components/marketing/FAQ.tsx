'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'

const FAQS = [
  {
    q: 'Что такое взаимный пиар и обмен рекламой?',
    a: 'Это когда два владельца площадок показывают рекламу друг друга: вы размещаете пост партнёра у себя, партнёр — ваш у себя. Оба получают новую аудиторию без денежных затрат.',
  },
  {
    q: 'Сколько стоит участие?',
    a: 'Ноль рублей. Добавление карточки, поиск партнёров и чат — бесплатны. AdSwap не берёт комиссию со сделок.',
  },
  {
    q: 'Кому подойдёт платформа?',
    a: 'Сайтам, блогам, медиа, интернет-магазинам и небольшим сервисам с аудиторией от ~1 000 визитов в месяц. Идеально для тех, кому дорога каждая тысяча рублей рекламного бюджета.',
  },
  {
    q: 'Как убедиться, что партнёр надёжный?',
    a: 'На карточке видны описание площадки, охваты, категория и рейтинг участника, который складывается из отзывов после завершённых сделок. Договорённости фиксируются в чате сделки.',
  },
  {
    q: 'Обязательно ли менять рекламу на рекламу?',
    a: 'Нет. В карточке можно указать удобный формат: чистый бартер, бартер с доплатой или платное размещение — вы сами определяете условия в переговорах.',
  },
]

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <section className="bg-surface-2">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-fg mb-4">
            Частые <span className="text-gradient-lime-pink">вопросы</span>
          </h2>
          <p className="text-fg-400 text-sm sm:text-base">
            Коротко о главном перед первой сделкой
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, i) => {
            const open = openIdx === i
            return (
              <div
                key={item.q}
                className={`card overflow-hidden transition-all duration-300 ${
                  open ? 'shadow-lift border-fg-200' : 'hover:border-fg-200'
                }`}
              >
                <button
                  onClick={() => setOpenIdx(open ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-7 py-5 text-left"
                  aria-expanded={open}
                >
                  <span className="font-semibold text-fg text-sm sm:text-base">{item.q}</span>
                  <span
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                      open ? 'bg-lime rotate-45' : 'bg-surface-2 group-hover:bg-surface-3'
                    }`}
                  >
                    <Plus size={16} className={open ? 'text-ink' : 'text-fg-400'} />
                  </span>
                </button>
                <div
                  className="grid transition-all duration-300 ease-out"
                  style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-7 pb-6 text-sm text-fg-400 leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
