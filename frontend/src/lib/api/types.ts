export interface ApiResponse<T = unknown> {
  success: boolean
  message: string
  data: T | null
  errors?: Record<string, string[]>
  meta?: { timestamp: string; requestId?: string }
}

export interface AuthPayload {
  user: { id: string; name: string; email: string }
  token: string
}

export interface FinanceWorkspaceResponse {
  categories: Array<{
    id: string
    userId?: string
    name: string
    type: 'income' | 'expense'
    color: string
    icon: string
  }>
  transactions: Array<{
    id: string
    userId?: string
    date: string
    amount: number
    categoryId: string
    description: string
    type: 'income' | 'expense'
    account?: string
  }>
  recurring: Array<{
    id: string
    userId?: string
    title: string
    categoryId: string
    amount: number
    type: 'income' | 'expense'
    frequency: 'weekly' | 'monthly' | 'yearly'
    nextDate: string
    enabled: boolean
  }>
  bills: Array<{
    id: string
    userId?: string
    name: string
    amount: number
    dueDate: string
    icon: string
  }>
  goals: Array<{
    id: string
    userId?: string
    title: string
    targetAmount: number
    currentAmount: number
    targetDate: string
  }>
  loans: Array<{
    id: string
    userId?: string
    name: string
    loanAmount: number
    remainingBalance: number
    interestRate: number
    monthlyPayment: number
    payoffDate: string
    status: 'ongoing' | 'paid'
    paymentDueDay: number
  }>
  loanPayments: Array<{
    id: string
    userId?: string
    loanId: string
    amount: number
    paidAt: string
    note?: string
  }>
  editLogs: Array<{
    id: string
    userId?: string
    entityType: string
    entityId: string
    entityLabel: string
    changes: Record<string, { from: string; to: string }>
    createdAt: string
  }>
  notifications: Array<{
    id: string
    userId?: string
    title: string
    message: string
    severity: string
    read: boolean
    createdAt: string
  }>
  budgetLimits: Array<{
    id: string
    userId?: string
    categoryId: string
    limit: number
  }>
  analytics: {
    summary: import('@/types').MonthlySummary
    chartData: import('@/types').ChartDataPoint[]
    expenseBreakdown: import('@/types').CategoryBreakdown[]
    incomeBreakdown: import('@/types').CategoryBreakdown[]
    budgets: import('@/types').Budget[]
    budgetAlerts: import('@/types').BudgetAlert[]
  }
}
