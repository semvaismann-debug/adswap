'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { User, Session } from '@supabase/supabase-js'
import { Zap, Menu, X, Plus } from 'lucide-react'
import NotificationsBell from './NotificationsBell'
import ThemeToggle from '@/components/marketing/ThemeToggle'

export default function Header() {
  const [user, setUser] = useState<User | null>(null)
  const [pendingDeals, setPendingDeals] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e: string, session: Session | null) => {
      setUser(session?.user ?? null)
    })
    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!user) { setPendingDeals(0); return }
    supabase
      .from('deals')
      .select('id', { count: 'exact', head: true })
      .eq('receiver_id', user.id)
      .eq('status', 'negotiating')
      .then(({ count }: { count: number | null }) => setPendingDeals(count ?? 0))
  }, [user])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  return (
    <header className="sticky top-0 z-50 px-3 sm:px-4 pt-3">
      <div
        className={`max-w-7xl mx-auto rounded-full transition-all duration-300 ${
          scrolled
            ? 'glass shadow-lift'
            : 'bg-surface/85 backdrop-blur-xl border border-line'
        }`}
      >
        <div className="flex items-center justify-between h-14 sm:h-16 px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="w-9 h-9 rounded-full bg-tile flex items-center justify-center transition-transform duration-300 group-hover:rotate-12">
              <Zap size={17} className="text-lime" />
            </span>
            <span className="font-display font-bold text-lg tracking-tight text-fg">
              Ad<span className="text-lime-dark">Swap</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-2 text-sm">
            <Link href="/" className="btn-ghost">Каталог</Link>
            {user ? (
              <>
                <Link href="/dashboard" className="btn-ghost">Дашборд</Link>
                <Link href="/deals" className="btn-ghost relative">
                  Сделки
                  {pendingDeals > 0 && (
                    <span className="absolute -top-1 -right-2 bg-pink text-white text-[10px] font-semibold rounded-full min-w-4 h-4 px-1 flex items-center justify-center">
                      {pendingDeals}
                    </span>
                  )}
                </Link>
                <NotificationsBell userId={user.id} />
                <ThemeToggle />
                <Link href="/sites/add" className="btn-accent ml-2">
                  <Plus size={15} />
                  Добавить рекламу
                </Link>
                <button onClick={handleSignOut} className="btn-ghost text-fg-400">Выйти</button>
              </>
            ) : (
              <>
                <Link href="/#how" className="btn-ghost">Как это работает</Link>
                <ThemeToggle />
                <Link href="/auth" className="btn-ghost">Войти</Link>
                <Link href="/auth" className="btn-primary ml-2">Начать бесплатно</Link>
              </>
            )}
          </nav>

          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              className="w-10 h-10 rounded-full flex items-center justify-center text-fg"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Меню"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-line px-5 py-4 flex flex-col gap-1 text-sm bg-surface rounded-b-3xl">
            <Link href="/" onClick={() => setMenuOpen(false)} className="btn-ghost w-full !justify-start">Каталог</Link>
            {user ? (
              <>
                <Link href="/dashboard" onClick={() => setMenuOpen(false)} className="btn-ghost w-full !justify-start">Дашборд</Link>
                <Link href="/deals" onClick={() => setMenuOpen(false)} className="btn-ghost w-full !justify-start">
                  Сделки {pendingDeals > 0 && <span className="bg-pink text-white text-[10px] font-semibold rounded-full min-w-4 h-4 px-1 flex items-center justify-center">{pendingDeals}</span>}
                </Link>
                <div className="py-2 border-y border-line my-1">
                  <NotificationsBell userId={user.id} />
                </div>
                <Link href="/sites/add" onClick={() => setMenuOpen(false)} className="btn-accent w-full my-1">
                  <Plus size={15} />
                  Добавить рекламу
                </Link>
                <button onClick={handleSignOut} className="btn-ghost w-full !justify-start text-fg-400">Выйти</button>
              </>
            ) : (
              <>
                <Link href="/#how" onClick={() => setMenuOpen(false)} className="btn-ghost w-full !justify-start">Как это работает</Link>
                <Link href="/auth" onClick={() => setMenuOpen(false)} className="btn-ghost w-full !justify-start">Войти</Link>
                <Link href="/auth" onClick={() => setMenuOpen(false)} className="btn-primary w-full my-1">Начать бесплатно</Link>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  )
}
