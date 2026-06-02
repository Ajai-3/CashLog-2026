import { useMutation, useQueryClient } from '@tanstack/react-query'
import { financeApi } from '@/api/services/financeApi'
import { queryKeys } from '@/api/queryKeys'
import type { TransactionType } from '@/types'

export function useCreateTransaction() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: {
      date: string
      amount: number
      categoryId: string
      description: string
      type: TransactionType
      account?: string
    }) => financeApi.createTransaction(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.finance.workspace }),
  })
}

export function useDeleteTransaction() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => financeApi.deleteTransaction(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.finance.workspace }),
  })
}
