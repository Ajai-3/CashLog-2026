import { apiClient, unwrap } from '@/lib/api/client'
import type { ApiResponse, FinanceWorkspaceResponse } from '@/lib/api/types'
import type {
  AppNotification,
  BillReminder,
  Budget,
  Category,
  EditLogEntry,
  Loan,
  LoanPayment,
  RecurringTransaction,
  SavingsGoal,
  Transaction,
  TransactionType,
} from '@/types'

function stripUserId<T extends { userId?: string }>(items: T[]): Omit<T, 'userId'>[] {
  return items.map(({ userId: _u, ...rest }) => rest as Omit<T, 'userId'>)
}

export function mapWorkspace(raw: FinanceWorkspaceResponse) {
  return {
    categories: stripUserId(raw.categories) as Category[],
    transactions: stripUserId(raw.transactions) as Transaction[],
    recurring: stripUserId(raw.recurring) as RecurringTransaction[],
    bills: stripUserId(raw.bills) as BillReminder[],
    goals: stripUserId(raw.goals) as SavingsGoal[],
    loans: stripUserId(raw.loans) as Loan[],
    loanPayments: stripUserId(raw.loanPayments) as LoanPayment[],
    editLogs: stripUserId(raw.editLogs) as EditLogEntry[],
    notifications: stripUserId(raw.notifications) as AppNotification[],
    budgetLimits: stripUserId(raw.budgetLimits),
    analytics: raw.analytics,
  }
}

export const financeApi = {
  getWorkspace: async () => {
    const data = await unwrap(apiClient.get<ApiResponse<FinanceWorkspaceResponse>>('/finance/workspace'))
    return mapWorkspace(data)
  },

  createTransaction: (body: {
    date: string
    amount: number
    categoryId: string
    description: string
    type: TransactionType
    account?: string
  }) => unwrap(apiClient.post<ApiResponse<Transaction>>('/transactions', body)),

  deleteTransaction: (id: string) => unwrap(apiClient.delete<ApiResponse<null>>(`/transactions/${id}`)),

  createCategory: (body: Omit<Category, 'id'>) =>
    unwrap(apiClient.post<ApiResponse<Category>>('/categories', body)),

  deleteCategory: (id: string) => unwrap(apiClient.delete<ApiResponse<null>>(`/categories/${id}`)),

  createRecurring: (body: Omit<RecurringTransaction, 'id'>) =>
    unwrap(apiClient.post<ApiResponse<RecurringTransaction>>('/recurring', body)),

  deleteRecurring: (id: string) => unwrap(apiClient.delete<ApiResponse<null>>(`/recurring/${id}`)),

  toggleRecurring: (id: string) =>
    unwrap(apiClient.patch<ApiResponse<RecurringTransaction>>(`/recurring/${id}/toggle`)),

  createBill: (body: Omit<BillReminder, 'id'>) =>
    unwrap(apiClient.post<ApiResponse<BillReminder>>('/bills', body)),

  updateBill: (id: string, body: Partial<Omit<BillReminder, 'id'>>) =>
    unwrap(apiClient.patch<ApiResponse<BillReminder>>(`/bills/${id}`, body)),

  deleteBill: (id: string) => unwrap(apiClient.delete<ApiResponse<null>>(`/bills/${id}`)),

  createGoal: (body: Omit<SavingsGoal, 'id'>) =>
    unwrap(apiClient.post<ApiResponse<SavingsGoal>>('/goals', body)),

  deleteGoal: (id: string) => unwrap(apiClient.delete<ApiResponse<null>>(`/goals/${id}`)),

  updateGoal: (id: string, body: Partial<Omit<SavingsGoal, 'id'>>) =>
    unwrap(apiClient.patch<ApiResponse<SavingsGoal>>(`/goals/${id}`, body)),

  updateGoalAmount: (id: string, currentAmount: number) =>
    unwrap(apiClient.patch<ApiResponse<SavingsGoal>>(`/goals/${id}/amount`, { currentAmount })),

  createLoan: (body: Omit<Loan, 'id'>) => unwrap(apiClient.post<ApiResponse<Loan>>('/loans', body)),

  updateLoan: (id: string, body: Partial<Omit<Loan, 'id'>>) =>
    unwrap(apiClient.patch<ApiResponse<Loan>>(`/loans/${id}`, body)),

  recordLoanPayment: (
    loanId: string,
    body: { amount: number; paidAt: string; note?: string }
  ) => unwrap(apiClient.post<ApiResponse<LoanPayment>>(`/loans/${loanId}/payments`, body)),

  deleteLoan: (id: string) => unwrap(apiClient.delete<ApiResponse<null>>(`/loans/${id}`)),

  deleteNotification: (id: string) =>
    unwrap(apiClient.delete<ApiResponse<null>>(`/notifications/${id}`)),

  createBudget: (body: { categoryId: string; limit: number }) =>
    unwrap(apiClient.post<ApiResponse<Budget>>('/budgets', body)),

  deleteBudget: (id: string) => unwrap(apiClient.delete<ApiResponse<null>>(`/budgets/${id}`)),
}
