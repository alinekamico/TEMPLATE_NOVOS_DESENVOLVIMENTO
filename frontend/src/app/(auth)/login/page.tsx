'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { login } from '@/lib/auth'

const schema = z.object({
  email: z.string().email('E-mail inválido'),
  password: z.string().min(6, 'Senha deve ter ao menos 6 caracteres'),
})
type FormData = z.infer<typeof schema>

export default function LoginPage() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    setError('')
    try {
      await login(data.email, data.password)
      router.push('/dashboard')
    } catch {
      setError('E-mail ou senha incorretos.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream px-4 py-8">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-cream-dark p-6 md:p-8">
        <div className="mb-8 text-center">
          <h1 className="font-display text-3xl text-charcoal">KAMI CO.</h1>
          <p className="font-sans text-charcoal-light text-sm mt-1">Acesse sua conta</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1 font-sans">E-mail</label>
            <input
              type="email"
              {...register('email')}
              placeholder="seu@kamico.com.br"
              className="w-full border border-cream-dark rounded-lg px-3 py-2 text-sm bg-cream focus:outline-none focus:ring-2 focus:ring-brand-600 text-charcoal font-sans"
            />
            {errors.email && <p className="text-brand-600 text-xs mt-1 font-sans">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-charcoal mb-1 font-sans">Senha</label>
            <input
              type="password"
              {...register('password')}
              placeholder="••••••••"
              className="w-full border border-cream-dark rounded-lg px-3 py-2 text-sm bg-cream focus:outline-none focus:ring-2 focus:ring-brand-600 text-charcoal font-sans"
            />
            {errors.password && <p className="text-brand-600 text-xs mt-1 font-sans">{errors.password.message}</p>}
          </div>

          {error && (
            <div className="bg-brand-50 border border-brand-400 text-brand-600 text-sm rounded-lg px-3 py-2 font-sans">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-600 hover:bg-brand-700 text-white font-sans font-medium py-2 rounded-lg text-sm transition disabled:opacity-50"
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <div className="mt-4 text-center">
          <a href="/reset-password" className="text-sm text-brand-600 hover:underline font-sans">
            Esqueci minha senha
          </a>
        </div>
      </div>
    </div>
  )
}
