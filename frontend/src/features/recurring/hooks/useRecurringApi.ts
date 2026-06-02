import { useMutation, useQueryClient } from '@tanstack/react-query'
import { financeApi } from '@/api/services/financeApi'
import { queryKeys } from '@/api/queryKeys'
import type { RecurringTransaction } from '@/types'

export function useCreateRecurring() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: Omit<RecurringTransaction, 'id'>) => financeApi.createRecurring(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.finance.workspace }),
  })
}

export function useDeleteRecurring() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => financeApi.deleteRecurring(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.finance.workspace }),
  })
}

export function useToggleRecurring() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => financeApi.toggleRecurring(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.finance.workspace }),
  })
}
