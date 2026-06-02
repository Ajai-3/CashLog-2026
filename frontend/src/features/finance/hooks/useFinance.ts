import { useCallback, useMemo } from 'react'
import { toast } from 'sonner'
import { useCreateTransaction, useDeleteTransaction } from '@/features/transactions/hooks/useTransactionsApi'
import { useCreateCategory, useDeleteCategory } from '@/features/categories/hooks/useCategoriesApi'
import { useCreateRecurring, useDeleteRecurring, useToggleRecurring } from '@/features/recurring/hooks/useRecurringApi'
import { useCreateBill, useDeleteBill, useUpdateBill } from '@/features/bills/hooks/useBillsApi'
import {
  useCreateGoal,
  useDeleteGoal,
  useUpdateGoal,
  useUpdateGoalAmount,
} from '@/features/goals/hooks/useGoalsApi'
import {
  useCreateLoan,
  useDeleteLoan,
  useRecordLoanPayment,
  useUpdateLoan,
} from '@/features/loans/hooks/useLoansApi'
import { useCreateBudget, useDeleteBudget } from '@/features/budgets/hooks/useBudgetsApi'
import { selectFinance } from '@/store/slices/financeSlice'
import { useAppSelector } from '@/store/hooks'
import type {
  BillReminder,
  Budget,
  Category,
  Loan,
  RecurringTransaction,
  SavingsGoal,
  TransactionType,
} from '@/types'

interface AddTransactionInput {
  date: string
  amount: number
  categoryId: string
  description: string
  type: TransactionType
  account?: string
}

export function useFinance() {
  const finance = useAppSelector(selectFinance)

  const createTx = useCreateTransaction()
  const deleteTx = useDeleteTransaction()
  const createCat = useCreateCategory()
  const deleteCat = useDeleteCategory()
  const createRec = useCreateRecurring()
  const deleteRec = useDeleteRecurring()
  const toggleRec = useToggleRecurring()
  const createBillMut = useCreateBill()
  const updateBillMut = useUpdateBill()
  const deleteBillMut = useDeleteBill()
  const createGoalMut = useCreateGoal()
  const updateGoalMut = useUpdateGoal()
  const deleteGoalMut = useDeleteGoal()
  const updateGoalAmountMut = useUpdateGoalAmount()
  const createLoanMut = useCreateLoan()
  const updateLoanMut = useUpdateLoan()
  const recordLoanPaymentMut = useRecordLoanPayment()
  const deleteLoanMut = useDeleteLoan()
  const createBudgetMut = useCreateBudget()
  const deleteBudgetMut = useDeleteBudget()

  const getCategoryById = useCallback(
    (id: string) => finance.categories.find((c) => c.id === id),
    [finance.categories]
  )

  const getLoanPayments = useCallback(
    (loanId: string) => finance.loanPayments.filter((p) => p.loanId === loanId),
    [finance.loanPayments]
  )

  const getEditLogs = useCallback(
    (entityType: string, entityId: string) =>
      finance.editLogs.filter((e) => e.entityType === entityType && e.entityId === entityId),
    [finance.editLogs]
  )

  const addTransaction = useCallback(
    (input: AddTransactionInput) => {
      createTx.mutate(input, {
        onSuccess: () => toast.success(`${input.type === 'income' ? 'Income' : 'Expense'} added`),
      })
    },
    [createTx]
  )

  const deleteTransaction = useCallback(
    (id: string) => {
      deleteTx.mutate(id, { onSuccess: () => toast.success('Transaction removed') })
    },
    [deleteTx]
  )

  const addCategory = useCallback(
    (cat: Omit<Category, 'id'>) => {
      createCat.mutate(cat, { onSuccess: () => toast.success('Category added') })
    },
    [createCat]
  )

  const deleteCategory = useCallback(
    (id: string) => {
      deleteCat.mutate(id, { onSuccess: () => toast.success('Category removed') })
    },
    [deleteCat]
  )

  const addRecurring = useCallback(
    (item: Omit<RecurringTransaction, 'id'>) => {
      createRec.mutate(item, { onSuccess: () => toast.success('Recurring transaction added') })
    },
    [createRec]
  )

  const deleteRecurring = useCallback(
    (id: string) => {
      deleteRec.mutate(id, { onSuccess: () => toast.success('Recurring item removed') })
    },
    [deleteRec]
  )

  const toggleRecurring = useCallback(
    (id: string) => {
      toggleRec.mutate(id)
    },
    [toggleRec]
  )

  const addBill = useCallback(
    (bill: Omit<BillReminder, 'id'>) => {
      createBillMut.mutate(bill, { onSuccess: () => toast.success('Bill reminder added') })
    },
    [createBillMut]
  )

  const updateBill = useCallback(
    (id: string, patch: Partial<Omit<BillReminder, 'id'>>) => {
      updateBillMut.mutate(
        { id, ...patch },
        { onSuccess: () => toast.success('Bill reminder updated') }
      )
    },
    [updateBillMut]
  )

  const deleteBill = useCallback(
    (id: string) => {
      deleteBillMut.mutate(id, { onSuccess: () => toast.success('Bill removed') })
    },
    [deleteBillMut]
  )

  const addGoal = useCallback(
    (goal: Omit<SavingsGoal, 'id'>) => {
      createGoalMut.mutate(goal, { onSuccess: () => toast.success('Savings goal created') })
    },
    [createGoalMut]
  )

  const deleteGoal = useCallback(
    (id: string) => {
      deleteGoalMut.mutate(id, { onSuccess: () => toast.success('Goal removed') })
    },
    [deleteGoalMut]
  )

  const updateGoal = useCallback(
    (id: string, patch: Partial<Omit<SavingsGoal, 'id'>>) => {
      updateGoalMut.mutate(
        { id, ...patch },
        { onSuccess: () => toast.success('Goal updated') }
      )
    },
    [updateGoalMut]
  )

  const updateGoalAmount = useCallback(
    (id: string, amount: number) => {
      updateGoalAmountMut.mutate(
        { id, currentAmount: amount },
        { onSuccess: () => toast.success('Goal progress updated') }
      )
    },
    [updateGoalAmountMut]
  )

  const addLoan = useCallback(
    (loan: Omit<Loan, 'id'>) => {
      createLoanMut.mutate(
        { ...loan, paymentDueDay: loan.paymentDueDay ?? 1 },
        { onSuccess: () => toast.success('Loan added') }
      )
    },
    [createLoanMut]
  )

  const updateLoan = useCallback(
    (id: string, patch: Partial<Omit<Loan, 'id'>>) => {
      updateLoanMut.mutate({ id, ...patch }, { onSuccess: () => toast.success('Loan updated') })
    },
    [updateLoanMut]
  )

  const recordLoanPayment = useCallback(
    (loanId: string, payment: { amount: number; paidAt: string; note?: string }) => {
      recordLoanPaymentMut.mutate(
        { loanId, ...payment },
        { onSuccess: () => toast.success('Payment recorded') }
      )
    },
    [recordLoanPaymentMut]
  )

  const deleteLoan = useCallback(
    (id: string) => {
      deleteLoanMut.mutate(id, { onSuccess: () => toast.success('Loan removed') })
    },
    [deleteLoanMut]
  )

  const addBudget = useCallback(
    (budget: Omit<Budget, 'id' | 'spent'>) => {
      createBudgetMut.mutate(budget, { onSuccess: () => toast.success('Budget limit set') })
    },
    [createBudgetMut]
  )

  const deleteBudget = useCallback(
    (id: string) => {
      deleteBudgetMut.mutate(id, { onSuccess: () => toast.success('Budget removed') })
    },
    [deleteBudgetMut]
  )

  return useMemo(
    () => ({
      isLoading: finance.isLoading,
      categories: finance.categories,
      transactions: finance.transactions,
      recurring: finance.recurring,
      bills: finance.bills,
      goals: finance.goals,
      loans: finance.loans,
      loanPayments: finance.loanPayments,
      editLogs: finance.editLogs,
      notifications: finance.notifications,
      budgetLimits: finance.budgetLimits,
      budgets: finance.budgets,
      budgetAlerts: finance.budgetAlerts,
      summary: finance.summary,
      chartData: finance.chartData,
      expenseBreakdown: finance.expenseBreakdown,
      incomeBreakdown: finance.incomeBreakdown,
      addTransaction,
      deleteTransaction,
      addCategory,
      deleteCategory,
      addRecurring,
      deleteRecurring,
      toggleRecurring,
      addBill,
      updateBill,
      deleteBill,
      addGoal,
      updateGoal,
      deleteGoal,
      updateGoalAmount,
      addLoan,
      updateLoan,
      recordLoanPayment,
      deleteLoan,
      getLoanPayments,
      getEditLogs,
      addBudget,
      deleteBudget,
      getCategoryById,
    }),
    [
      finance,
      addTransaction,
      deleteTransaction,
      addCategory,
      deleteCategory,
      addRecurring,
      deleteRecurring,
      toggleRecurring,
      addBill,
      updateBill,
      deleteBill,
      addGoal,
      updateGoal,
      deleteGoal,
      updateGoalAmount,
      addLoan,
      updateLoan,
      recordLoanPayment,
      deleteLoan,
      getLoanPayments,
      getEditLogs,
      addBudget,
      deleteBudget,
      getCategoryById,
    ]
  )
}
