import type { TransactionTypeValue } from '../../domain/types/transaction-type.const.js'
import type { CategoryTypeValue } from '../../domain/types/category-type.const.js'
import type { RecurringFrequencyValue } from '../../domain/types/recurring-frequency.const.js'
import type { LoanStatusValue } from '../../domain/types/loan-status.const.js'

export interface UserScopedDto {
  userId: string
}

export interface CreateTransactionDto extends UserScopedDto {
  date: string
  amount: number
  categoryId: string
  description: string
  type: TransactionTypeValue
  account?: string
}

export interface DeleteByIdDto extends UserScopedDto {
  id: string
}

export interface CreateCategoryDto extends UserScopedDto {
  name: string
  type: CategoryTypeValue
  color: string
  icon: string
}

export interface CreateRecurringDto extends UserScopedDto {
  title: string
  categoryId: string
  amount: number
  type: TransactionTypeValue
  frequency: RecurringFrequencyValue
  nextDate: string
  enabled: boolean
}

export interface CreateBillDto extends UserScopedDto {
  name: string
  amount: number
  dueDate: string
  icon: string
}

export interface UpdateBillDto extends UserScopedDto {
  id: string
  name?: string
  amount?: number
  dueDate?: string
  icon?: string
}

export interface CreateGoalDto extends UserScopedDto {
  title: string
  targetAmount: number
  currentAmount: number
  targetDate: string
}

export interface UpdateGoalAmountDto extends UserScopedDto {
  id: string
  currentAmount: number
}

export interface CreateLoanDto extends UserScopedDto {
  name: string
  loanAmount: number
  remainingBalance: number
  interestRate: number
  monthlyPayment: number
  payoffDate: string
  status: LoanStatusValue
  paymentDueDay?: number
}

export interface RecordLoanPaymentDto extends UserScopedDto {
  loanId: string
  amount: number
  paidAt: string
  note?: string
}

export interface UpdateLoanDto extends UserScopedDto {
  id: string
  name?: string
  loanAmount?: number
  remainingBalance?: number
  interestRate?: number
  monthlyPayment?: number
  payoffDate?: string
  status?: LoanStatusValue
  paymentDueDay?: number
}

export interface CreateBudgetDto extends UserScopedDto {
  categoryId: string
  limit: number
}
