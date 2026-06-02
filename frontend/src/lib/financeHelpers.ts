import type { Budget, BudgetAlert, CategoryBreakdown, ChartDataPoint, Transaction } from '@/types'

export function computeSpentByCategory(transactions: Transaction[]): Record<string, number> {
  const spent: Record<string, number> = {}
  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      spent[t.categoryId] = (spent[t.categoryId] ?? 0) + t.amount
    })
  return spent
}

export function computeBudgetAlerts(
  budgets: Omit<Budget, 'spent'>[],
  spentMap: Record<string, number>
): BudgetAlert[] {
  const alerts: BudgetAlert[] = []
  budgets.forEach((b) => {
    const spent = spentMap[b.categoryId] ?? 0
    const pct = b.limit > 0 ? (spent / b.limit) * 100 : 0
    if (pct > 100) {
      alerts.push({
        id: `alert-${b.id}-danger`,
        message: `${b.categoryId} budget exceeded`,
        severity: 'danger',
        categoryId: b.categoryId,
      })
    } else if (pct >= 80) {
      alerts.push({
        id: `alert-${b.id}-warn`,
        message: `${b.categoryId} budget is ${Math.round(pct)}% used`,
        severity: 'warning',
        categoryId: b.categoryId,
      })
    }
  })
  return alerts
}

export function mergeBudgetsWithSpent(
  budgets: Omit<Budget, 'spent'>[],
  spentMap: Record<string, number>
): Budget[] {
  return budgets.map((b) => ({
    ...b,
    spent: spentMap[b.categoryId] ?? 0,
  }))
}

export function buildExpenseBreakdown(
  transactions: Transaction[],
  categories: { id: string; name: string; color: string }[]
): CategoryBreakdown[] {
  const spent = computeSpentByCategory(transactions)
  const total = Object.values(spent).reduce((s, v) => s + v, 0)
  if (total === 0) return []

  return categories
    .filter((c) => spent[c.id])
    .map((c) => {
      const value = spent[c.id]
      return {
        name: c.name,
        value,
        color: c.color,
        percent: Math.round((value / total) * 100),
      }
    })
    .sort((a, b) => b.value - a.value)
}

export function buildIncomeBreakdown(
  transactions: Transaction[],
  categories: { id: string; name: string; color: string; type: string }[]
): CategoryBreakdown[] {
  const income: Record<string, number> = {}
  transactions
    .filter((t) => t.type === 'income')
    .forEach((t) => {
      income[t.categoryId] = (income[t.categoryId] ?? 0) + t.amount
    })
  const total = Object.values(income).reduce((s, v) => s + v, 0)
  if (total === 0) return []

  return categories
    .filter((c) => c.type === 'income' && income[c.id])
    .map((c) => ({
      name: c.name,
      value: income[c.id],
      color: c.color,
      percent: Math.round((income[c.id] / total) * 100),
    }))
    .sort((a, b) => b.value - a.value)
}

export function buildMonthlyChartData(transactions: Transaction[]): ChartDataPoint[] {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
  const byMonth: Record<string, { income: number; expenses: number }> = {}

  transactions.forEach((t) => {
    const m = new Date(t.date).getMonth()
    const key = months[m] ?? 'May'
    if (!byMonth[key]) byMonth[key] = { income: 0, expenses: 0 }
    if (t.type === 'income') byMonth[key].income += t.amount
    else byMonth[key].expenses += t.amount
  })

  return months.map((month) => ({
    month,
    income: byMonth[month]?.income ?? 0,
    expenses: byMonth[month]?.expenses ?? 0,
  }))
}
