import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          50:  '#f0f4ff',
          100: '#e0eaff',
          200: '#c7d7fe',
          300: '#a5bbfd',
          400: '#8096fb',
          500: '#6272f5',
          600: '#4f55e9',
          700: '#4143ce',
          800: '#3538a7',
          900: '#1e2461',
          950: '#0f1240',
        },
        // Брендовые цвета — одинаковы в обеих темах
        ink: {
          DEFAULT: '#0B1215',
          600: '#28302F',
          400: '#5A6663',
          200: '#B4BCB8',
          100: '#E4E9E4',
        },
        lime: {
          DEFAULT: '#BFF93F',
          dark:  '#ADDF41',
          soft:  '#EDFFC2',
        },
        pink: {
          DEFAULT: '#FFA9E9',
          soft: '#FFD9F0',
        },
        // Семантические темы (светлая ↔ тёмная через CSS-переменные)
        bg:      'rgb(var(--c-bg) / <alpha-value>)',
        fg: {
          DEFAULT: 'rgb(var(--c-fg) / <alpha-value>)',
          600: 'rgb(var(--c-fg-600) / <alpha-value>)',
          400: 'rgb(var(--c-fg-400) / <alpha-value>)',
          200: 'rgb(var(--c-fg-200) / <alpha-value>)',
        },
        surface: {
          DEFAULT: 'rgb(var(--c-surface) / <alpha-value>)',
          2: 'rgb(var(--c-surface-2) / <alpha-value>)',
          3: 'rgb(var(--c-surface-3) / <alpha-value>)',
        },
        line: 'rgb(var(--c-line) / <alpha-value>)',
        brand:    'rgb(var(--c-brand) / <alpha-value>)',
        onbrand:  'rgb(var(--c-onbrand) / <alpha-value>)',
        tile:     'rgb(var(--c-tile) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Unbounded', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        soft: '0 2px 12px rgba(11, 18, 21, 0.05)',
        lift: '0 12px 32px rgba(11, 18, 21, 0.10)',
        lime: '0 8px 24px rgba(191, 249, 63, 0.45)',
      },
      keyframes: {
        blob: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(24px, -32px) scale(1.08)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.94)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pop: {
          '0%': { transform: 'scale(0.6)', opacity: '0' },
          '70%': { transform: 'scale(1.06)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
      },
      animation: {
        blob: 'blob 14s ease-in-out infinite',
        marquee: 'marquee 32s linear infinite',
        'marquee-slow': 'marquee 48s linear infinite',
        floaty: 'floaty 4.5s ease-in-out infinite',
        pop: 'pop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) both',
        shimmer: 'shimmer 2.6s linear infinite',
      },
    },
  },
  plugins: [],
}
export default config
