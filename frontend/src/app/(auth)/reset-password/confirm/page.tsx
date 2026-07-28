'use client'
import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import api from '@/lib/api'

const schema = z.object({
  password: z.string().min(8, 'A senha deve ter ao menos 8 caracteres'),
  confirm: z.string(),
}).refine((d) => d.password === d.confirm, {
  message: 'As senhas não coincidem',
  path: ['confirm'],
})
type FormData = z.infer<typeof schema>

export default function ResetPasswordConfirmPage() {
  const router = useRouter()
  const params = useSearchParams()
  const token = params.get('token')
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!token) router.replace('/login')
  }, [token, router])

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    setError('')
    try {
      await api.post('/auth/password-reset/confirm', {
        token,
        new_password: data.password,
      })
      setDone(true)
    } catch {
      setError('Link inválido ou expirado. Solicite um novo link de redefinição.')
    }
  }

  if (done) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream px-4 py-8">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-cream-dark p-8 text-center">
          <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="font-display text-xl text-charcoal mb-2">Senha redefinida!</h2>
          <p className="font-sans text-sm text-charcoal-light mb-6">
            Sua senha foi alterada com sucesso. Agora você pode entrar com a nova senha.
          </p>
          <a
            href="/login"
            className="inline-block bg-brand-600 hover:bg-brand-700 text-white font-sans font-medium px-6 py-2 rounded-lg text-sm transition"
          >
            Ir para o login
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream px-4 py-8">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-cream-dark p-8">
        <div className="mb-6">
          <h1 className="font-display text-2xl text-charcoal">Nova senha</h1>
          <p className="font-sans text-sm text-charcoal-light mt-1">
            Digite e confirme sua nova senha.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1 font-sans">Nova senha</label>
            <input
              type="password"
              {...register('password')}
              placeholder="Mínimo 8 caracteres"
              className="w-full border border-cream-dark rounded-lg px-3 py-2 text-sm bg-cream focus:outline-none focus:ring-2 focus:ring-brand-600 text-charcoal font-sans"
            />
            {errors.password && <p className="text-brand-600 text-xs mt-1 font-sans">{errors.password.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-charcoal mb-1 font-sans">Confirmar nova senha</label>
            <input
              type="password"
              {...register('confirm')}
              placeholder="Repita a nova senha"
              className="w-full border border-cream-dark rounded-lg px-3 py-2 text-sm bg-cream focus:outline-none focus:ring-2 focus:ring-brand-600 text-charcoal font-sans"
            />
            {errors.confirm && <p className="text-brand-600 text-xs mt-1 font-sans">{errors.confirm.message}</p>}
          </div>

          {error && (
            <div className="bg-brand-50 border border-brand-400 text-brand-600 text-sm rounded-lg px-3 py-2 font-sans">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-brand-600 hover:bg-brand-700 text-white font-sans font-medium py-2 rounded-lg text-sm transition disabled:opacity-50"
          >
            {isSubmitting ? 'Salvando...' : 'Salvar nova senha'}
          </button>
        </form>

        <div className="mt-4 text-center">
          <a href="/login" className="text-sm text-charcoal-light hover:underline font-sans">
            Voltar ao login
          </a>
        </div>
      </div>
    </div>
  )
}
