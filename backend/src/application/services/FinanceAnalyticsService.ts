import { injectable } from 'inversify'
import {
  BudgetAlertEntity,
  BudgetEntity,
  type BudgetLimitEntity,
} from '../../domain/entities/Budget.entity.js'
import type { CategoryEntity } from '../../domain/entities/Category.entity.js'
import {
  CategoryBreakdownEntity,
  ChartDataPointEntity,
  FinanceAnalyticsEntity,
  MonthlySummaryEntity,
} from '../../domain/entities/FinanceAnalytics.entity.js'
import type { GoalEntity } from '../../domain/entities/Goal.entity.js'
import type { TransactionEntity } from '../../domain/entities/Transaction.entity.js'
import { BudgetAlertSeverity } from '../../domain/types/budget-alert-severity.const.js'
import { CategoryType } from '../../domain/types/category-type.const.js'
import { TransactionType } from '../../domain/types/transaction-type.const.js'
import type { IFinanceAnalyticsService } from '../../domain/interfaces/services/IFinanceAnalyticsService.js'

const MAX_SAFE_AMOUNT = 1e12

function clampAmount(n: number): number {
  if (!Number.isFinite(n) || n < 0) return 0
  return Math.min(n, MAX_SAFE_AMOUNT)
}

function percentChange(current: number, previous: number): number {
  if (previous === 0) return current === 0 ? 0 : 100
  return ((current - previous) / previous) * 100
}

@injectable()
export class FinanceAnalyticsService implements IFinanceAnalyticsService {
  compute(
    transactions: TransactionEntity[],
    categories: CategoryEntity[],
    budgetLimits: BudgetLimitEntity[],
    goals: GoalEntity[]
  ): FinanceAnalyticsEntity {
    const spentMap = this._computeSpentByCategory(transactions)
    const budgets = budgetLimits.map(
      (b) => new BudgetEntity(b.id, b.userId, b.categoryId, b.limit, spentMap[b.categoryId] ?? 0)
    )
    const budgetAlerts = this._computeBudgetAlerts(budgetLimits, spentMap, categories)
    const summary = this._computeSummary(transactions, goals)
    const chartData = this._buildMonthlyChartData(transactions)
    const expenseBreakdown = this._buildExpenseBreakdown(transactions, categories)
    const incomeBreakdown = this._buildIncomeBreakdown(transactions, categories)

    return new FinanceAnalyticsEntity(
      summary,
      chartData,
      expenseBreakdown,
      incomeBreakdown,
      budgets,
      budgetAlerts
    )
  }

  private _computeSpentByCategory(transactions: TransactionEntity[]): Record<string, number> {
    const spent: Record<string, number> = {}
    transactions
      .filter((t) => t.type === TransactionType.Expense)
      .forEach((t) => {
        spent[t.categoryId] = (spent[t.categoryId] ?? 0) + clampAmount(t.amount)
      })
    return spent
  }

  private _computeBudgetAlerts(
    budgets: BudgetLimitEntity[],
    spentMap: Record<string, number>,
    categories: CategoryEntity[]
  ): BudgetAlertEntity[] {
    const alerts: BudgetAlertEntity[] = []
    budgets.forEach((b) => {
      const spent = spentMap[b.categoryId] ?? 0
      const pct = b.limit > 0 ? (spent / b.limit) * 100 : 0
      const catName = categories.find((c) => c.id === b.categoryId)?.name ?? b.categoryId
      if (pct > 100) {
        alerts.push(
          new BudgetAlertEntity(
            `alert-${b.id}-danger`,
            `${catName} budget exceeded`,
            BudgetAlertSeverity.Danger,
            b.categoryId
          )
        )
      } else if (pct >= 80) {
        alerts.push(
          new BudgetAlertEntity(
            `alert-${b.id}-warn`,
            `${catName} budget is ${Math.round(pct)}% used`,
            BudgetAlertSeverity.Warning,
            b.categoryId
          )
        )
      }
    })
    return alerts
  }

  private _monthTotals(
    transactions: TransactionEntity[],
    year: number,
    month: number
  ): { income: number; expenses: number } {
    let income = 0
    let expenses = 0
    transactions.forEach((t) => {
      const d = new Date(t.date)
      if (d.getFullYear() !== year || d.getMonth() !== month) return
      if (t.type === TransactionType.Income) income += clampAmount(t.amount)
      else expenses += clampAmount(t.amount)
    })
    return { income, expenses }
  }

  private _computeSummary(
    transactions: TransactionEntity[],
    goals: GoalEntity[]
  ): MonthlySummaryEntity {
    const now = new Date()
    const cur = this._monthTotals(transactions, now.getFullYear(), now.getMonth())
    const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 1)
    const prev = this._monthTotals(transactions, prevDate.getFullYear(), prevDate.getMonth())

    const income = cur.income
    const expenses = cur.expenses
    const balance = income - expenses
    const prevBalance = prev.income - prev.expenses
    const savings = goals.reduce((s, g) => s + clampAmount(g.currentAmount), 0)
    const prevSavings = savings

    return new MonthlySummaryEntity(
      income,
      expenses,
      balance,
      savings,
      percentChange(income, prev.income),
      percentChange(expenses, prev.expenses),
      percentChange(balance, prevBalance),
      percentChange(savings, prevSavings)
    )
  }

  private _buildMonthlyChartData(transactions: TransactionEntity[]): ChartDataPointEntity[] {
    const now = new Date()
    const points: ChartDataPointEntity[] = []
    const monthsBack = transactions.length > 40 ? 11 : 5
    for (let i = monthsBack; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
      const label =
        monthsBack > 5
          ? d.toLocaleString('en-IN', { month: 'short', year: '2-digit' })
          : d.toLocaleString('en-IN', { month: 'short' })
      const totals = this._monthTotals(transactions, d.getFullYear(), d.getMonth())
      points.push(
        new ChartDataPointEntity(label, clampAmount(totals.income), clampAmount(totals.expenses))
      )
    }
    return points
  }

  private _buildExpenseBreakdown(
    transactions: TransactionEntity[],
    categories: CategoryEntity[]
  ): CategoryBreakdownEntity[] {
    const spent = this._computeSpentByCategory(transactions)
    const total = Object.values(spent).reduce((s, v) => s + v, 0)
    if (total === 0) return []
    return categories
      .filter((c) => spent[c.id])
      .map(
        (c) =>
          new CategoryBreakdownEntity(
            c.name,
            spent[c.id],
            c.color,
            Math.round((spent[c.id] / total) * 100)
          )
      )
      .sort((a, b) => b.value - a.value)
  }

  private _buildIncomeBreakdown(
    transactions: TransactionEntity[],
    categories: CategoryEntity[]
  ): CategoryBreakdownEntity[] {
    const income: Record<string, number> = {}
    transactions
      .filter((t) => t.type === TransactionType.Income)
      .forEach((t) => {
        income[t.categoryId] = (income[t.categoryId] ?? 0) + clampAmount(t.amount)
      })
    const total = Object.values(income).reduce((s, v) => s + v, 0)
    if (total === 0) return []
    return categories
      .filter((c) => c.type === CategoryType.Income && income[c.id])
      .map(
        (c) =>
          new CategoryBreakdownEntity(
            c.name,
            income[c.id],
            c.color,
            Math.round((income[c.id] / total) * 100)
          )
      )
      .sort((a, b) => b.value - a.value)
  }
}
