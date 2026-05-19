import type { BudgetLimitEntity } from '../../entities/Budget.entity.js'
import type { CategoryEntity } from '../../entities/Category.entity.js'
import type { FinanceAnalyticsEntity } from '../../entities/FinanceAnalytics.entity.js'
import type { GoalEntity } from '../../entities/Goal.entity.js'
import type { TransactionEntity } from '../../entities/Transaction.entity.js'

export interface IFinanceAnalyticsService {
  compute(
    transactions: TransactionEntity[],
    categories: CategoryEntity[],
    budgetLimits: BudgetLimitEntity[],
    goals: GoalEntity[]
  ): FinanceAnalyticsEntity
}
