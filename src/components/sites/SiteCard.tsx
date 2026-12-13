import Link from 'next/link'
import Image from 'next/image'
import { Globe, Users, MapPin, ArrowRight, TreePine } from 'lucide-react'
import type { Website } from '@/lib/types'
import { CATEGORIES } from '@/lib/types'
import clsx from 'clsx'
import UserRating from '@/components/reviews/UserRating'

const CATEGORY_STYLES: Record<string, string> = {
  technology:    'bg-blue-50 text-blue-700',
  business:      'bg-emerald-50 text-emerald-700',
  lifestyle:     'bg-pink-50 text-pink-700',
  news:          'bg-orange-50 text-orange-700',
  entertainment: 'bg-purple-50 text-purple-700',
  education:     'bg-cyan-50 text-cyan-700',
  health:        'bg-green-50 text-green-700',
  travel:        'bg-yellow-50 text-yellow-700',
  food:          'bg-red-50 text-red-700',
  fashion:       'bg-pink-50 text-pink-700',
  other:         'bg-cream text-ink-600',
}

function formatTraffic(n: number | null): string {
  if (!n) return '—'
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`
  return String(n)
}

/** Карточка, добавленная 1 января, получает бейдж «Новогодняя сделка». */
function isNewYearDeal(createdAt: string): boolean {
  const d = new Date(createdAt)
  return d.getMonth() === 0 && d.getDate() === 1
}

export default function SiteCard({ site }: { site: Website }) {
  const categoryLabel = CATEGORIES.find(c => c.value === site.category)?.label ?? site.category
  const nyDeal = isNewYearDeal(site.created_at)

  return (
    <Link
      href={`/sites/${site.id}`}
      className="group card relative p-5 flex flex-col gap-4 hover:shadow-lift hover:-translate-y-1 hover:border-lime transition-all duration-300"
    >
      {nyDeal && (
        <span className="chip absolute -top-2.5 right-4 bg-lime text-ink font-semibold shadow-lime border border-lime-dark/30 z-10">
          <TreePine size={12} />
          Новогодняя сделка
        </span>
      )}

      <div className="flex items-start gap-3">
        <div className="w-12 h-12 rounded-2xl bg-cream border border-ink-100 flex items-center justify-center flex-shrink-0 overflow-hidden group-hover:bg-lime-soft transition-colors duration-300">
          {site.logo_url ? (
            <Image src={site.logo_url} alt={site.name} width={48} height={48} className="object-contain" />
          ) : (
            <Globe size={22} className="text-ink-400" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-ink truncate group-hover:text-ink-600 transition-colors">
            {site.name}
          </h3>
          <p className="text-xs text-ink-200 truncate">{site.url}</p>
        </div>
      </div>

      {site.description && (
        <p className="text-sm text-ink-400 line-clamp-2 leading-relaxed">{site.description}</p>
      )}

      <div className="flex items-center justify-between mt-auto pt-3 border-t border-ink-100">
        <div className="flex items-center gap-3 text-xs text-ink-400">
          {site.traffic && (
            <span className="flex items-center gap-1">
              <Users size={12} />
              {formatTraffic(site.traffic)}/мес
            </span>
          )}
          {site.geo && (
            <span className="flex items-center gap-1">
              <MapPin size={12} />
              {site.geo}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <UserRating userId={site.owner_id} />
          <span className={clsx('chip text-ink-600', CATEGORY_STYLES[site.category] ?? CATEGORY_STYLES.other)}>
            {categoryLabel}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-end text-ink text-xs font-medium gap-1 opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 -mt-2">
        Подробнее <ArrowRight size={12} />
      </div>
    </Link>
  )
}
