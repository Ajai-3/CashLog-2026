import { useMutation, useQueryClient } from '@tanstack/react-query'
import { financeApi } from '@/api/services/financeApi'
import { queryKeys } from '@/api/queryKeys'
import type { Category } from '@/types'

export function useCreateCategory() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: Omit<Category, 'id'>) => financeApi.createCategory(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.finance.workspace }),
  })
}

export function useDeleteCategory() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => financeApi.deleteCategory(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.finance.workspace }),
  })
}
