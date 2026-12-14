'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Zap, Mail, Lock, User, Eye, EyeOff } from 'lucide-react'

type Mode = 'signin' | 'signup'

export default function AuthPage() {
  const [mode, setMode] = useState<Mode>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const router = useRouter()
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      if (mode === 'signup') {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName } },
        })
        if (error) throw error
        if (data.user) {
          await supabase.from('profiles').upsert({
            id: data.user.id,
            full_name: fullName,
          })
          setSuccess('РђРєРєР°СѓРЅС‚ СЃРѕР·РґР°РЅ! РџСЂРѕРІРµСЂСЊС‚Рµ РїРѕС‡С‚Сѓ РґР»СЏ РїРѕРґС‚РІРµСЂР¶РґРµРЅРёСЏ.')
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        router.push('/dashboard')
        router.refresh()
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'РџСЂРѕРёР·РѕС€Р»Р° РѕС€РёР±РєР°'
      if (msg.includes('Invalid login')) setError('РќРµРІРµСЂРЅС‹Р№ email РёР»Рё РїР°СЂРѕР»СЊ')
      else if (msg.includes('already registered')) setError('Р­С‚РѕС‚ email СѓР¶Рµ Р·Р°СЂРµРіРёСЃС‚СЂРёСЂРѕРІР°РЅ')
      else if (msg.includes('Password')) setError('РџР°СЂРѕР»СЊ РґРѕР»Р¶РµРЅ СЃРѕРґРµСЂР¶Р°С‚СЊ РЅРµ РјРµРЅРµРµ 6 СЃРёРјРІРѕР»РѕРІ')
      else setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[calc(100vh-128px)] flex items-center justify-center px-4 py-12 hero-mesh">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-tile mb-4 shadow-soft">
            <Zap size={26} className="text-lime" />
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-fg">
            {mode === 'signin' ? 'Р’РѕР№С‚Рё РІ AdSwap' : 'РЎРѕР·РґР°С‚СЊ Р°РєРєР°СѓРЅС‚'}
          </h1>
          <p className="text-fg-400 text-sm mt-2">
            {mode === 'signin' ? 'Р”РѕР±СЂРѕ РїРѕР¶Р°Р»РѕРІР°С‚СЊ РѕР±СЂР°С‚РЅРѕ' : 'РќР°С‡РЅРёС‚Рµ РѕР±РјРµРЅРёРІР°С‚СЊ СЂРµРєР»Р°РјСѓ Р±РµСЃРїР»Р°С‚РЅРѕ'}
          </p>
        </div>

        <div className="card p-8 shadow-lift">
          <div className="flex rounded-full bg-surface-2 p-1 mb-6">
            <button
              onClick={() => { setMode('signin'); setError('') }}
              className={`flex-1 py-2 text-sm font-medium rounded-full transition-all ${mode === 'signin' ? 'bg-fg text-bg shadow-soft' : 'text-fg-400 hover:text-fg'}`}
            >
              Р’РѕР№С‚Рё
            </button>
            <button
              onClick={() => { setMode('signup'); setError('') }}
              className={`flex-1 py-2 text-sm font-medium rounded-full transition-all ${mode === 'signup' ? 'bg-fg text-bg shadow-soft' : 'text-fg-400 hover:text-fg'}`}
            >
              Р РµРіРёСЃС‚СЂР°С†РёСЏ
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {mode === 'signup' && (
              <div>
                <label className="block text-sm font-medium text-fg-600 mb-1">РРјСЏ</label>
                <div className="relative">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-fg-200" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    placeholder="Р’Р°С€Рµ РёРјСЏ"
                    className="input-base pl-11"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-fg-600 mb-1">Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-fg-200" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input-base pl-11"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-fg-600 mb-1">РџР°СЂРѕР»СЊ</label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-fg-200" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="РњРёРЅРёРјСѓРј 6 СЃРёРјРІРѕР»РѕРІ"
                  className="input-base pl-11 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-fg-200 hover:text-fg-400"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 text-red-700 text-sm px-3 py-2 rounded-lg border border-red-200">{error}</div>
            )}
            {success && (
              <div className="bg-green-50 text-green-700 text-sm px-3 py-2 rounded-lg border border-green-200">{success}</div>
            )}

            <button type="submit" disabled={loading} className="btn-accent w-full py-3 mt-2">
              {loading ? 'Р—Р°РіСЂСѓР·РєР°...' : mode === 'signin' ? 'Р’РѕР№С‚Рё' : 'РЎРѕР·РґР°С‚СЊ Р°РєРєР°СѓРЅС‚'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
