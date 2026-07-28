'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import api from '@/lib/api'

const requestSchema = z.object({
  email: z.string().email('E-mail inválido'),
})
type RequestForm = z.infer<typeof requestSchema>

export default function ResetPasswordPage() {
  const [sent, setSent] = useState(false)

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RequestForm>({
    resolver: zodResolver(requestSchema),
  })

  const onSubmit = async (data: RequestForm) => {
    await api.post('/auth/password-reset/request', { email: data.email })
    setSent(true)
  }

  if (sent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream px-4 py-8">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-cream-dark p-6 md:p-8 text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Verifique seu e-mail</h2>
          <p className="text-gray-500 text-sm">
            Se o e-mail estiver cadastrado, você receberá as instruções para redefinir sua senha.
          </p>
          <a href="/login" className="mt-6 inline-block text-sm text-brand-600 hover:underline">
            Voltar ao login
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream px-4 py-8">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-cream-dark p-6 md:p-8">
        <div className="mb-6">
          <h1 className="text-xl font-bold text-gray-900">Redefinir senha</h1>
          <p className="text-gray-500 text-sm mt-1">
            Digite seu e-mail e enviaremos as instruções.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
            <input
              type="email"
              {...register('email')}
              placeholder="seu@kamico.com.br"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-brand-600 hover:bg-brand-700 text-white font-medium py-2 rounded-lg text-sm transition disabled:opacity-50"
          >
            {isSubmitting ? 'Enviando...' : 'Enviar instruções'}
          </button>
        </form>

        <div className="mt-4 text-center">
          <a href="/login" className="text-sm text-gray-500 hover:underline">
            Voltar ao login
          </a>
        </div>
      </div>
    </div>
  )
}
