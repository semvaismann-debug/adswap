import { createClient } from '@/lib/supabase/server'
import CatalogSection from '@/components/sites/CatalogSection'
import NewYearPromo from '@/components/marketing/NewYearPromo'
import Hero from '@/components/marketing/Hero'
import StatsBand from '@/components/marketing/StatsBand'
import HowItWorks from '@/components/marketing/HowItWorks'
import Advantages from '@/components/marketing/Advantages'
import NichesMarquee from '@/components/marketing/NichesMarquee'
import FAQ from '@/components/marketing/FAQ'
import FinalCTA from '@/components/marketing/FinalCTA'

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function HomePage(props: Props) {
  const searchParams = await props.searchParams
  const q = typeof searchParams.q === 'string' ? searchParams.q : ''
  const category = typeof searchParams.category === 'string' ? searchParams.category : ''
  const page = typeof searchParams.page === 'string' ? parseInt(searchParams.page, 10) : 1
  const PAGE_SIZE = 12

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  let query = supabase.from('websites').select('*, profiles(full_name)', { count: 'exact' })

  if (q) {
    query = query.or(`name.ilike.%${q}%,url.ilike.%${q}%,description.ilike.%${q}%`)
  }
  if (category) {
    query = query.eq('category', category)
  }

  const from = (page - 1) * PAGE_SIZE
  const to = from + PAGE_SIZE - 1

  const { data: sites, count } = await query
    .order('created_at', { ascending: false })
    .range(from, to)

  const isAuthenticated = !!user

  return (
    <div>
      <Hero isAuthenticated={isAuthenticated} />

      {/* Новогодняя акция: обратный отсчёт до 1 января, в сам день — конфетти и оффер */}
      <NewYearPromo isAuthenticated={isAuthenticated} />

      <StatsBand totalSites={count ?? 0} />

      <div id="how">
        <HowItWorks />
      </div>

      {/* Каталог — серверная фильтрация */}
      <CatalogSection
        initialSites={sites ?? []}
        totalCount={count ?? 0}
        initialQ={q}
        initialCategory={category}
        currentPage={page}
      />

      <Advantages />

      <NichesMarquee />

      <div id="faq">
        <FAQ />
      </div>

      <FinalCTA isAuthenticated={isAuthenticated} />
    </div>
  )
}
