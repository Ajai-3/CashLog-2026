export type TransactionType = 'income' | 'expense'

export type CategoryType = 'income' | 'expense'

export interface Category {
  id: string
  name: string
  type: CategoryType
  color: string
  icon: string
}

export interface Transaction {
  id: string
  date: string
  amount: number
  categoryId: string
  description: string
  type: TransactionType
  account?: string
}

export interface RecurringTransaction {
  id: string
  title: string
  categoryId: string
  amount: number
  type: TransactionType
  frequency: 'weekly' | 'monthly' | 'yearly'
  nextDate: string
  enabled: boolean
}

export interface BillReminder {
  id: string
  name: string
  amount: number
  dueDate: string
  icon: string
}

export interface SavingsGoal {
  id: string
  title: string
  targetAmount: number
  currentAmount: number
  targetDate: string
}

export interface Loan {
  id: string
  name: string
  loanAmount: number
  remainingBalance: number
  interestRate: number
  monthlyPayment: number
  payoffDate: string
  status: 'ongoing' | 'paid'
  paymentDueDay: number
}

export interface LoanPayment {
  id: string
  loanId: string
  amount: number
  paidAt: string
  note?: string
}

export interface EditLogEntry {
  id: string
  entityType: string
  entityId: string
  entityLabel: string
  changes: Record<string, { from: string; to: string }>
  createdAt: string
}

export interface AppNotification {
  id: string
  title: string
  message: string
  severity: string
  read: boolean
  createdAt: string
}

export interface Budget {
  id: string
  categoryId: string
  limit: number
  spent: number
}

export interface BudgetAlert {
  id: string
  message: string
  severity: 'warning' | 'danger'
  categoryId: string
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

export interface MonthlySummary {
  totalIncome: number
  totalExpenses: number
  balance: number
  savings: number
  incomeChange: number
  expensesChange: number
  balanceChange: number
  savingsChange: number
}

export interface ChartDataPoint {
  month: string
  income: number
  expenses: number
}

export interface CategoryBreakdown {
  name: string
  value: number
  color: string
  percent: number
}
