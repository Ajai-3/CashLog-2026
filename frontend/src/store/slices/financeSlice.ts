import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type {
  AppNotification,
  BillReminder,
  Budget,
  BudgetAlert,
  Category,
  CategoryBreakdown,
  ChartDataPoint,
  EditLogEntry,
  Loan,
  LoanPayment,
  MonthlySummary,
  RecurringTransaction,
  SavingsGoal,
  Transaction,
} from '@/types'

export interface FinanceState {
  isLoading: boolean
  categories: Category[]
  transactions: Transaction[]
  recurring: RecurringTransaction[]
  bills: BillReminder[]
  goals: SavingsGoal[]
  loans: Loan[]
  loanPayments: LoanPayment[]
  editLogs: EditLogEntry[]
  notifications: AppNotification[]
  budgetLimits: { id: string; categoryId: string; limit: number }[]
  budgets: Budget[]
  budgetAlerts: BudgetAlert[]
  summary: MonthlySummary
  chartData: ChartDataPoint[]
  expenseBreakdown: CategoryBreakdown[]
  incomeBreakdown: CategoryBreakdown[]
}

const emptySummary: MonthlySummary = {
  totalIncome: 0,
  totalExpenses: 0,
  balance: 0,
  savings: 0,
  incomeChange: 0,
  expensesChange: 0,
  balanceChange: 0,
  savingsChange: 0,
}

const initialState: FinanceState = {
  isLoading: false,
  categories: [],
  transactions: [],
  recurring: [],
  bills: [],
  goals: [],
  loans: [],
  loanPayments: [],
  editLogs: [],
  notifications: [],
  budgetLimits: [],
  budgets: [],
  budgetAlerts: [],
  summary: emptySummary,
  chartData: [],
  expenseBreakdown: [],
  incomeBreakdown: [],
}

export type WorkspacePayload = Omit<FinanceState, 'isLoading'>

const financeSlice = createSlice({
  name: 'finance',
  initialState,
  reducers: {
    setFinanceLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload
    },
    setWorkspace(_state, action: PayloadAction<WorkspacePayload>) {
      return { ...action.payload, isLoading: false }
    },
    clearFinance() {
      return initialState
    },
  },
})

export const { setFinanceLoading, setWorkspace, clearFinance } = financeSlice.actions

export const selectFinance = (state: { finance: FinanceState }) => state.finance

export default financeSlice.reducer
