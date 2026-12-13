'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import SiteCard from './SiteCard'
import { CATEGORIES, type Website } from '@/lib/types'
import { Search, ChevronDown, X, Check } from 'lucide-react'

const PAGE_SIZE = 12

export default function CatalogSection({
  initialSites,
  totalCount,
  initialQ,
  initialCategory,
  currentPage
}:
{
  initialSites: Website[]
  totalCount: number
  initialQ: string
  initialCategory: string
  currentPage: number
}) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [q, setQ] = useState(initialQ)
  const [sortOpen, setSortOpen] = useState(false)
  const sortRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) setSortOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE))

  const pushParams = (newQ?: string, newCategory?: string, newPage?: number) => {
    const params = new URLSearchParams(searchParams.toString())
    if (newQ !== undefined) {
      if (newQ) params.set('q', newQ)
      else params.delete('q')
    }
    if (newCategory !== undefined) {
      if (newCategory) params.set('category', newCategory)
      else params.delete('category')
    }
    if (newPage !== undefined) {
      if (newPage > 1) params.set('page', newPage.toString())
      else params.delete('page')
    }
    router.push(`/?${params.toString()}`, { scroll: false })
  }

  const handleCategory = (cat: string) => {
    pushParams(undefined, cat, 1)
    setSortOpen(false)
  }

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setQ(val)
    pushParams(val, undefined, 1)
  }

  const handleSearchReset = () => {
    setQ('')
    pushParams('', undefined, 1)
  }

  const handleResetAll = () => {
    setQ('')
    router.push('/', { scroll: false })
  }

  const activeCategoryLabel = CATEGORIES.find(c => c.value === initialCategory)?.label

  return (
    <section id="catalog" className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {/* Поиск */}
        <div className="flex gap-2 mb-8">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-200" />
            <input
              type="text"
              value={q}
              onChange={handleSearchChange}
              placeholder="Поиск по названию, URL или описанию..."
              className="input-base pl-11 pr-4 h-12 shadow-soft"
            />
            {q && (
              <button
                onClick={handleSearchReset}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-cream hover:bg-ink-100 flex items-center justify-center text-ink-400 transition-colors"
                aria-label="Очистить поиск"
              >
                <X size={13} />
              </button>
            )}
          </div>
        </div>

        {/* Заголовок результатов + фильтр */}
        <div className="flex items-center justify-between mb-6 gap-4">
          <h2 className="text-base sm:text-lg font-semibold text-ink flex items-center gap-2 flex-wrap min-w-0">
            {initialCategory ? (
              <>
                <span className="text-ink-400 font-normal text-sm hidden sm:inline">Категория:</span>
                <span>{activeCategoryLabel}</span>
                <button
                  onClick={() => handleCategory('')}
                  className="flex items-center gap-1 text-sm font-normal text-ink-200 hover:text-red-500 transition-colors"
                  title="Сбросить"
                >
                  <X size={14} />
                </button>
              </>
            ) : (
              <span>{q ? 'Результаты поиска' : 'Каталог площадок'}</span>
            )}
            <span className="chip bg-cream text-ink-400">{totalCount}</span>
          </h2>

          {/* Дропдаун категорий */}
          <div ref={sortRef} className="relative flex-shrink-0">
            <button
              onClick={() => setSortOpen(v => !v)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-medium transition-all shadow-soft ${
                sortOpen
                  ? 'bg-ink text-white border-ink shadow-lift'
                  : 'bg-white text-ink border-ink-100 hover:border-ink-400'
              }`}
            >
              <span>{activeCategoryLabel ?? 'Все категории'}</span>
              <ChevronDown size={15} className={`transition-transform duration-200 ${sortOpen ? 'rotate-180' : ''}`} />
            </button>

            {sortOpen && (
              <div className="absolute right-0 top-full mt-2 z-30 w-60 bg-white border border-ink-100 rounded-3xl shadow-lift overflow-hidden animate-pop">
                <button
                  onClick={() => handleCategory('')}
                  className={`w-full flex items-center justify-between px-5 py-3 text-sm transition-colors ${
                    !initialCategory ? 'bg-ink text-white font-medium' : 'text-ink-600 hover:bg-cream'
                  }`}
                >
                  <span>Все категории</span>
                  {!initialCategory && <Check size={13} />}
                </button>

                <div className="h-px bg-ink-100 mx-4" />

                <div className="max-h-72 overflow-y-auto py-1">
                  {CATEGORIES.map(cat => {
                    const isActive = initialCategory === cat.value
                    return (
                      <button
                        key={cat.value}
                        onClick={() => handleCategory(cat.value)}
                        className={`w-full flex items-center justify-between px-5 py-2.5 text-sm transition-colors ${
                          isActive ? 'bg-ink text-white font-medium' : 'text-ink-600 hover:bg-cream'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {isActive && <Check size={13} className="text-lime" />}
                          {cat.label}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Сетка карточек */}
        {initialSites.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {initialSites.map(site => <SiteCard key={site.id} site={site} />)}
          </div>
        ) : (
          <div className="card text-center py-20 text-ink-400">
            <Search size={40} className="mx-auto mb-4 text-ink-100" />
            {!q && !initialCategory ? (
              <>
                <p className="text-lg font-medium text-ink font-display">Каталог пока пуст</p>
                <p className="text-sm mt-1 mb-6">Станьте первым — добавьте свою площадку</p>
                <a href="/sites/add" className="btn-accent mt-2 inline-flex">Добавить площадку</a>
              </>
            ) : (
              <>
                <p className="text-lg font-medium text-ink">Ничего не найдено</p>
                <p className="text-sm mt-1 mb-6">Попробуйте изменить запрос или убрать фильтр</p>
                <button onClick={handleResetAll} className="btn-secondary mt-2 inline-flex">
                  Сбросить фильтры
                </button>
              </>
            )}
          </div>
        )}

        {/* Пагинация */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-3 mt-10">
            {currentPage > 1 && (
              <button onClick={() => pushParams(undefined, undefined, currentPage - 1)} className="btn-secondary px-5 py-2.5 text-sm">← Назад</button>
            )}
            <span className="chip bg-cream text-ink-400 px-4 py-2">{currentPage} / {totalPages}</span>
            {currentPage < totalPages && (
              <button onClick={() => pushParams(undefined, undefined, currentPage + 1)} className="btn-secondary px-5 py-2.5 text-sm">Вперёд →</button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
