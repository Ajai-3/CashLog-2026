import { apiClient, unwrap } from '@/lib/api/client'
import type { ApiResponse, AuthPayload } from '@/lib/api/types'

export const authApi = {
  register: (body: { name: string; email: string; password: string }) =>
    unwrap(apiClient.post<ApiResponse<AuthPayload>>('/auth/register', body)),

  login: (body: { email: string; password: string }) =>
    unwrap(apiClient.post<ApiResponse<AuthPayload>>('/auth/login', body)),

  me: () => unwrap(apiClient.get<ApiResponse<{ id: string; name: string; email: string }>>('/auth/me')),

  updateName: (name: string) =>
    unwrap(apiClient.patch<ApiResponse<{ id: string; name: string; email: string }>>('/auth/profile/name', { name })),

  updateEmail: (email: string) =>
    unwrap(apiClient.patch<ApiResponse<{ id: string; name: string; email: string }>>('/auth/profile/email', { email })),

  updatePassword: (currentPassword: string, newPassword: string) =>
    unwrap(
      apiClient.patch<ApiResponse<null>>('/auth/profile/password', {
        currentPassword,
        newPassword,
      })
    ),

  deleteAccount: (password: string) =>
    unwrap(apiClient.delete<ApiResponse<null>>('/auth/account', { data: { password } })),
}
