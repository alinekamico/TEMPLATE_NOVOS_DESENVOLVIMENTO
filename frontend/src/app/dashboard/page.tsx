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
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <h1 className="font-semibold text-gray-900">KAMI CO.</h1>
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <span>{user.name}</span>
          <span className="bg-gray-100 px-2 py-0.5 rounded text-xs font-medium">{user.role}</span>
          <button onClick={logout} className="text-red-500 hover:underline text-xs">Sair</button>
        </div>
      </header>

      <main className="p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-1">Olá, {user.name.split(' ')[0]}!</h2>
        <p className="text-gray-500 text-sm">
          Este é o dashboard base do template. Adicione aqui os módulos do seu sistema.
        </p>
      </main>
    </div>
  )
}
