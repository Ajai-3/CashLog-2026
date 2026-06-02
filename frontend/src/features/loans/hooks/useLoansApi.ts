import { useMutation, useQueryClient } from '@tanstack/react-query'
import { financeApi } from '@/api/services/financeApi'
import { queryKeys } from '@/api/queryKeys'
import type { Loan } from '@/types'

export function useCreateLoan() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: Omit<Loan, 'id'>) => financeApi.createLoan(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.finance.workspace }),
  })
}

export function useUpdateLoan() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...body }: Partial<Omit<Loan, 'id'>> & { id: string }) =>
      financeApi.updateLoan(id, body),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.finance.workspace }),
  })
}

export function useRecordLoanPayment() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({
      loanId,
      amount,
      paidAt,
      note,
    }: {
      loanId: string
      amount: number
      paidAt: string
      note?: string
    }) => financeApi.recordLoanPayment(loanId, { amount, paidAt, note }),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.finance.workspace }),
  })
}

export function useDeleteLoan() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => financeApi.deleteLoan(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.finance.workspace }),
  })
}
