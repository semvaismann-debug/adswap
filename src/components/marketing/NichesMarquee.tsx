import Reveal from './Reveal'
import { CATEGORIES } from '@/lib/types'

/** Бегущая строка категорий — дышит и намекает на широту каталога. */
export default function NichesMarquee() {
  const items = CATEGORIES.map((c) => c.label)
  const row = [...items, ...items] // дубль для бесшовного цикла

  return (
    <section className="bg-white border-y border-ink-100 py-8 overflow-hidden" aria-hidden="true">
      <Reveal>
        <div className="text-center mb-6">
          <span className="text-xs uppercase tracking-[0.22em] text-ink-400 font-medium">
            11 ниш для обмена — от технологий до путешествий
          </span>
        </div>
        <div className="mask-fade-x">
          <div className="flex w-max animate-marquee gap-3">
            {row.map((label, i) => (
              <span
                key={`${label}-${i}`}
                className="chip bg-cream border border-ink-100 text-ink-600 px-5 py-2 text-sm whitespace-nowrap"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
