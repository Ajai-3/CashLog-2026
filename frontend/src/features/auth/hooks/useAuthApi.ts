import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { authApi } from '@/api/services/authApi'
import { queryKeys } from '@/api/queryKeys'
import { getToken } from '@/lib/api/token'

export function useAuthMe(enabled = true) {
  return useQuery({
    queryKey: queryKeys.auth.me,
    queryFn: () => authApi.me(),
    enabled: enabled && !!getToken(),
    retry: false,
  })
}

export function useLoginMutation() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: authApi.login,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.auth.me })
      qc.invalidateQueries({ queryKey: queryKeys.finance.workspace })
    },
  })
}

export function useRegisterMutation() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: authApi.register,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.auth.me })
      qc.invalidateQueries({ queryKey: queryKeys.finance.workspace })
    },
  })
}

export function useUpdateNameMutation() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (name: string) => authApi.updateName(name),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.auth.me }),
  })
}

export function useUpdateEmailMutation() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (email: string) => authApi.updateEmail(email),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.auth.me }),
  })
}

export function useUpdatePasswordMutation() {
  return useMutation({
    mutationFn: ({ currentPassword, newPassword }: { currentPassword: string; newPassword: string }) =>
      authApi.updatePassword(currentPassword, newPassword),
  })
}

export function useDeleteAccountMutation() {
  return useMutation({
    mutationFn: (password: string) => authApi.deleteAccount(password),
  })
}
