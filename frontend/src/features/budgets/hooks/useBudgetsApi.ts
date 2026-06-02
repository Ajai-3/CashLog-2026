import { useMutation, useQueryClient } from '@tanstack/react-query'
import { financeApi } from '@/api/services/financeApi'
import { queryKeys } from '@/api/queryKeys'

export function useCreateBudget() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: { categoryId: string; limit: number }) => financeApi.createBudget(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.finance.workspace }),
  })
}

export function useDeleteBudget() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => financeApi.deleteBudget(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.finance.workspace }),
  })
}
