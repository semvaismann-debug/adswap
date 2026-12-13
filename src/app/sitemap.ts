import { MetadataRoute } from 'next'
import { createClient } from '@supabase/supabase-js'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Для sitemap нам не нужны куки, поэтому используем обычный клиент
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  const supabase = createClient(supabaseUrl, supabaseKey)

  // Получаем все сайты
  const { data: websites } = await supabase.from('websites').select('id, created_at')

  const siteEntries: MetadataRoute.Sitemap = (websites || []).map((site) => ({
    url: `https://adswap.space/sites/${site.id}`,
    lastModified: site.created_at,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  return [
    {
      url: 'https://adswap.space',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: 'https://adswap.space/dashboard',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.5,
    },
    ...siteEntries,
  ]
}
