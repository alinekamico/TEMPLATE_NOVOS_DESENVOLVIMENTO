import api from './api'

export interface User {
  id: number
  name: string
  email: string
  department: string | null
  role: 'ADMIN' | 'USER' | 'READ_ONLY'
}

export async function login(email: string, password: string): Promise<void> {
  const { data } = await api.post('/auth/login', { email, password })
  localStorage.setItem('access_token', data.access_token)
  localStorage.setItem('refresh_token', data.refresh_token)
}

export async function logout(): Promise<void> {
  localStorage.clear()
  window.location.href = '/login'
}

export async function getMe(): Promise<User> {
  const { data } = await api.get('/auth/me')
  return data
}

export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') return false
  return !!localStorage.getItem('access_token')
}
