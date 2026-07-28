'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getMe, logout, User } from '@/lib/auth'

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    getMe()
      .then(setUser)
      .catch(() => router.push('/login'))
  }, [router])

  if (!user) return <div className="min-h-screen flex items-center justify-center text-gray-400">Carregando...</div>

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-charcoal px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
        <h1 className="font-display text-white text-lg md:text-xl">KAMI CO.</h1>
        <div className="flex items-center gap-2 md:gap-4 text-sm">
          <span className="hidden sm:block text-cream font-sans">{user.name}</span>
          <span className="bg-brand-600 text-white px-2 py-0.5 rounded text-xs font-sans font-medium">{user.role}</span>
          <button onClick={logout} className="text-cream-dark hover:text-white text-xs font-sans transition">Sair</button>
        </div>
      </header>

      <main className="px-4 py-6 md:px-6 md:py-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-xl md:text-2xl text-charcoal mb-1">Olá, {user.name.split(' ')[0]}!</h2>
          <p className="font-sans text-charcoal-light text-sm">
            Este é o dashboard base do template. Adicione aqui os módulos do seu sistema.
          </p>
        </div>
      </main>
    </div>
  )
}
