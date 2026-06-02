import { useMutation, useQueryClient } from '@tanstack/react-query'
import { financeApi } from '@/api/services/financeApi'
import { queryKeys } from '@/api/queryKeys'
import type { SavingsGoal } from '@/types'

export function useCreateGoal() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: Omit<SavingsGoal, 'id'>) => financeApi.createGoal(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.finance.workspace }),
  })
}

export function useUpdateGoal() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...body }: Partial<Omit<SavingsGoal, 'id'>> & { id: string }) =>
      financeApi.updateGoal(id, body),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.finance.workspace }),
  })
}

export function useUpdateGoalAmount() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, currentAmount }: { id: string; currentAmount: number }) =>
      financeApi.updateGoalAmount(id, currentAmount),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.finance.workspace }),
  })
}

export function useDeleteGoal() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => financeApi.deleteGoal(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.finance.workspace }),
  })
}
