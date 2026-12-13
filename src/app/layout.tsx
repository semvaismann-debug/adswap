import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Snowfall from '@/components/marketing/Snowfall'

export const metadata: Metadata = {
  title: 'AdSwap — обмен рекламой и взаимный пиар напрямую',
  description: 'Платформа для взаимовыгодного обмена рекламой между владельцами сайтов и блогов: 0 ₽ комиссии, напрямую без посредников, чат сделки и отзывы.',
  openGraph: {
    title: 'AdSwap — обмен рекламой без бюджета',
    description: 'Находите партнёров со схожей аудиторией и обменивайтесь рекламой бесплатно. 0 ₽ комиссии.',
    url: 'https://adswap.space',
    siteName: 'AdSwap',
    locale: 'ru_RU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AdSwap — обмен рекламой и взаимный пиар',
    description: 'Обменяйтесь рекламой с другими площадками. Бесплатно и напрямую.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className="flex flex-col min-h-screen bg-white text-ink">
        {/* Снег идёт по всему сайту в новогоднем окне (20 дек — 10 янв) */}
        <Snowfall />
        <Header />
        <main className="flex-1 relative">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
