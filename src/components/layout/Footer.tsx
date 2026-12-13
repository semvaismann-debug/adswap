import { Zap } from 'lucide-react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

export default async function Footer() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <footer className="bg-ink text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-10">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4 group w-fit">
              <span className="w-9 h-9 rounded-full bg-lime flex items-center justify-center transition-transform duration-300 group-hover:rotate-12">
                <Zap size={17} className="text-ink" />
              </span>
              <span className="font-display font-bold text-lg tracking-tight">
                Ad<span className="text-lime">Swap</span>
              </span>
            </Link>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              P2P платформа для обмена рекламой между владельцами сайтов и блогов.
              Напрямую, без посредников, с нулевой комиссией.
            </p>
          </div>

          <div className="text-sm">
            <div className="text-xs uppercase tracking-[0.2em] text-white/40 font-medium mb-4">Платформа</div>
            <div className="flex flex-col gap-2.5">
              <Link href="/#catalog" className="text-white/70 hover:text-lime transition-colors w-fit">Каталог</Link>
              <Link href="/#how" className="text-white/70 hover:text-lime transition-colors w-fit">Как это работает</Link>
              <Link href="/#faq" className="text-white/70 hover:text-lime transition-colors w-fit">Вопросы и ответы</Link>
            </div>
          </div>

          <div className="text-sm">
            <div className="text-xs uppercase tracking-[0.2em] text-white/40 font-medium mb-4">Аккаунт</div>
            <div className="flex flex-col gap-2.5">
              {user ? (
                <>
                  <Link href="/dashboard" className="text-white/70 hover:text-lime transition-colors w-fit">Дашборд</Link>
                  <Link href="/deals" className="text-white/70 hover:text-lime transition-colors w-fit">Мои сделки</Link>
                  <Link href="/sites/add" className="text-white/70 hover:text-lime transition-colors w-fit">Добавить рекламу</Link>
                </>
              ) : (
                <>
                  <Link href="/auth" className="text-white/70 hover:text-lime transition-colors w-fit">Войти</Link>
                  <Link href="/auth" className="text-white/70 hover:text-lime transition-colors w-fit">Создать аккаунт</Link>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <span>© {new Date().getFullYear()} AdSwap. Все права защищены.</span>
          <span>
            Обмен рекламой · Взаимный пиар · <span className="text-lime">0 ₽ комиссии</span>
          </span>
        </div>
      </div>
    </footer>
  )
}
