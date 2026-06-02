import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { APP_PATHS } from '@/constants/app-routes'
import { useAuth } from '@/features/auth/hooks/useAuth'

export function useAuthForm() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { login, signup } = useAuth()
  const navigate = useNavigate()

  const handleLogin = async (email: string, password: string) => {
    setLoading(true)
    setError(null)
    const ok = await login(email, password)
    setLoading(false)
    if (ok) navigate(APP_PATHS.Dashboard)
    else setError('Invalid credentials')
  }

  const handleSignup = async (name: string, email: string, password: string) => {
    setLoading(true)
    setError(null)
    const ok = await signup(name, email, password)
    setLoading(false)
    if (ok) navigate(APP_PATHS.Dashboard)
    else setError('Signup failed')
  }

  return { loading, error, handleLogin, handleSignup }
}
