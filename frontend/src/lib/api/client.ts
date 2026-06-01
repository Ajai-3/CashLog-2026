import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { toast } from 'sonner'
import type { ApiResponse } from './types'
import { APP_PATHS } from '@/constants/app-routes'
import { clearAuthStorage, getToken } from './token'

const baseURL = import.meta.env.VITE_API_URL ?? '/api'

export const apiClient = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
})

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

apiClient.interceptors.response.use(
  (response) => {
    const body = response.data as ApiResponse
    if (body && typeof body === 'object' && 'success' in body && !body.success) {
      return Promise.reject(new Error(body.message || 'Request failed'))
    }
    return response
  },
  (error: AxiosError<ApiResponse>) => {
    const status = error.response?.status
    const message =
      error.response?.data?.message ?? error.message ?? 'Something went wrong'

    if (status === 401) {
      clearAuthStorage()
      if (!window.location.pathname.startsWith(APP_PATHS.Login)) {
        toast.error('Session expired. Please sign in again.')
        window.location.href = APP_PATHS.Login
      }
    } else if (status !== 401) {
      toast.error(message)
    }

    return Promise.reject(error)
  }
)

export async function unwrap<T>(promise: Promise<{ data: ApiResponse<T> }>): Promise<T> {
  const { data } = await promise
  if (!data.success || data.data === null) {
    throw new Error(data.message || 'Request failed')
  }
  return data.data
}
