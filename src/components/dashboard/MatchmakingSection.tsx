import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Sparkles, Globe, ArrowRight } from 'lucide-react'
import Image from 'next/image'

export default async function MatchmakingSection({ userId }: { userId: string }) {
  const supabase = await createClient()

  // 1. Get user's sites to find out their categories
  const { data: mySites } = await supabase
    .from('websites')
    .select('id, category')
    .eq('owner_id', userId)

  if (!mySites || mySites.length === 0) {
    return null // No matchmaking if no sites
  }

  const myCategories = Array.from(new Set(mySites.map(s => s.category)))
  const mySiteIds = mySites.map(s => s.id)

  // 2. Query other people's sites in the same categories
  // In a real AI Matchmaking system, we'd use pgvector or OpenAI embeddings,
  // but for now, simple category matching is a great V1!
  const { data: recommended } = await supabase
    .from('websites')
    .select('id, name, url, category, traffic, logo_url, owner_id')
    .in('category', myCategories)
    .neq('owner_id', userId) // not mine
    .order('traffic', { ascending: false }) // Recommend high traffic first
    .limit(4)

  if (!recommended || recommended.length === 0) {
    return null
  }

  return (
    <div className="card p-6 mt-6 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 border-indigo-100 dark:from-indigo-950/20 dark:to-purple-950/20 dark:border-indigo-900/50">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-indigo-900 dark:text-indigo-200 flex items-center gap-2">
          <Sparkles size={18} className="text-indigo-500" /> 
          Умные рекомендации
        </h2>
      </div>
      <p className="text-sm text-indigo-800/70 dark:text-indigo-300/70 mb-4">
        Мы подобрали сайты из схожих категорий для взаимного пиара:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recommended.map(site => (
          <Link key={site.id} href={`/sites/${site.id}`}
            className="flex items-center gap-3 p-3 rounded-lg bg-white/60 dark:bg-navy-900/60 border border-white/40 dark:border-navy-800 hover:bg-white dark:hover:bg-navy-800 hover:shadow-sm transition-all group">
            <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800/50 flex items-center justify-center flex-shrink-0 overflow-hidden">
              {site.logo_url
                ? <Image src={site.logo_url} alt={site.name} width={40} height={40} className="object-contain" />
                : <Globe size={18} className="text-indigo-400" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-navy-900 dark:text-gray-100 text-sm truncate">{site.name}</p>
              <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                <span className="truncate">{site.url}</span>
                {site.traffic && <span>• ~{(site.traffic / 1000).toFixed(0)}K трафик</span>}
              </div>
            </div>
            <ArrowRight size={14} className="text-indigo-300 group-hover:text-indigo-500 flex-shrink-0 transition-colors" />
          </Link>
        ))}
      </div>
    </div>
  )
}
