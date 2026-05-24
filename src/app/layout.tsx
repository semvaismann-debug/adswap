import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { ThemeProvider } from '@/components/layout/ThemeProvider'

export const metadata: Metadata = {
  title: 'AdSwap — P2P обмен рекламой',
  description: 'Платформа для взаимовыгодного обмена рекламой между владельцами сайтов',
  openGraph: {
    title: 'AdSwap — Кросс-маркетинг нового поколения',
    description: 'Находите партнеров со схожей аудиторией и обменивайтесь трафиком бесплатно.',
    url: 'https://adswap.app', // Placeholder
    siteName: 'AdSwap',
    locale: 'ru_RU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AdSwap — P2P обмен рекламой',
    description: 'Платформа для взаимовыгодного обмена рекламой',
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className="flex flex-col min-h-screen bg-white dark:bg-navy-950 text-gray-900 dark:text-gray-100 transition-colors">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
