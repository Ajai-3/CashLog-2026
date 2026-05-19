import type { BillEntity } from './Bill.entity.js'
import { BudgetAlertEntity, BudgetEntity, type BudgetLimitEntity } from './Budget.entity.js'
import type { CategoryEntity } from './Category.entity.js'
import type { GoalEntity } from './Goal.entity.js'
import type { LoanEntity } from './Loan.entity.js'
import type { LoanPaymentEntity } from './LoanPayment.entity.js'
import type { EditLogEntity } from './EditLog.entity.js'
import type { NotificationEntity } from './Notification.entity.js'
import type { RecurringEntity } from './Recurring.entity.js'
import type { TransactionEntity } from './Transaction.entity.js'

export class MonthlySummaryEntity {
  constructor(
    public readonly totalIncome: number,
    public readonly totalExpenses: number,
    public readonly balance: number,
    public readonly savings: number,
    public readonly incomeChange: number,
    public readonly expensesChange: number,
    public readonly balanceChange: number,
    public readonly savingsChange: number
  ) {}
}

export class ChartDataPointEntity {
  constructor(
    public readonly month: string,
    public readonly income: number,
    public readonly expenses: number
  ) {}
}

export class CategoryBreakdownEntity {
  constructor(
    public readonly name: string,
    public readonly value: number,
    public readonly color: string,
    public readonly percent: number
  ) {}
}

export class FinanceAnalyticsEntity {
  constructor(
    public readonly summary: MonthlySummaryEntity,
    public readonly chartData: ChartDataPointEntity[],
    public readonly expenseBreakdown: CategoryBreakdownEntity[],
    public readonly incomeBreakdown: CategoryBreakdownEntity[],
    public readonly budgets: BudgetEntity[],
    public readonly budgetAlerts: BudgetAlertEntity[]
  ) {}
}

export class FinanceWorkspaceEntity {
  constructor(
    public readonly categories: CategoryEntity[],
    public readonly transactions: TransactionEntity[],
    public readonly recurring: RecurringEntity[],
    public readonly bills: BillEntity[],
    public readonly goals: GoalEntity[],
    public readonly loans: LoanEntity[],
    public readonly budgetLimits: BudgetLimitEntity[],
    public readonly analytics: FinanceAnalyticsEntity,
    public readonly loanPayments: LoanPaymentEntity[],
    public readonly editLogs: EditLogEntity[],
    public readonly notifications: NotificationEntity[]
  ) {}
}
