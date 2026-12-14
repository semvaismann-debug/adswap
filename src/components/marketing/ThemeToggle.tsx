'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { Moon, Sun } from 'lucide-react'

/** Луна/солнце: переключает светлую тему (восходящее солнце) и тёмную (новогодняя ночь). */
export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  // до монтирования не знаем тему — рендерим заглушку той же формы, без прыжков вёрстки
  if (!mounted) return <span className="w-9 h-9 inline-block" aria-hidden="true" />

  const isDark = resolvedTheme === 'dark'

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={isDark ? 'Включить светлую тему' : 'Включить тёмную тему'}
      title={isDark ? 'Восходящее солнце' : 'Новогодняя ночь'}
      className="w-9 h-9 rounded-full flex items-center justify-center border border-line bg-surface-2 text-fg-600 hover:text-lime-dark hover:border-lime/60 transition-all duration-300"
    >
      {isDark ? (
        <Sun size={17} className="text-lime" />
      ) : (
        <Moon size={17} className="text-fg-600" />
      )}
    </button>
  )
}
