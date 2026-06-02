import {
  endOfMonth,
  endOfYear,
  format,
  startOfMonth,
  startOfYear,
  subMonths,
} from 'date-fns'
import type { Category, ChartDataPoint, MonthlySummary, Transaction } from '@/types'

export type PeriodMode = 'month' | 'year' | 'all'

export interface PeriodFilter {
  mode: PeriodMode
  /** Active when mode is `month` */
  month: Date
  /** Active when mode is `year` */
  year: number
}

function clampAmount(n: number): number {
  if (!Number.isFinite(n) || n < 0) return 0
  return n
}

function percentChange(current: number, previous: number): number {
  if (previous === 0) return current === 0 ? 0 : 100
  return ((current - previous) / previous) * 100
}

function monthTotals(
  transactions: Transaction[],
  year: number,
  month: number
): { income: number; expenses: number } {
  let income = 0
  let expenses = 0
  transactions.forEach((t) => {
    const d = new Date(t.date)
    if (d.getFullYear() !== year || d.getMonth() !== month) return
    if (t.type === 'income') income += clampAmount(t.amount)
    else expenses += clampAmount(t.amount)
  })
  return { income, expenses }
}

function yearTotals(
  transactions: Transaction[],
  year: number
): { income: number; expenses: number } {
  let income = 0
  let expenses = 0
  transactions.forEach((t) => {
    const d = new Date(t.date)
    if (d.getFullYear() !== year) return
    if (t.type === 'income') income += clampAmount(t.amount)
    else expenses += clampAmount(t.amount)
  })
  return { income, expenses }
}

function allTotals(transactions: Transaction[]): { income: number; expenses: number } {
  let income = 0
  let expenses = 0
  transactions.forEach((t) => {
    if (t.type === 'income') income += clampAmount(t.amount)
    else expenses += clampAmount(t.amount)
  })
  return { income, expenses }
}

export function filterTransactionsByPeriod(
  transactions: Transaction[],
  filter: PeriodFilter
): Transaction[] {
  if (filter.mode === 'all') return transactions

  if (filter.mode === 'year') {
    const start = format(startOfYear(new Date(filter.year, 0, 1)), 'yyyy-MM-dd')
    const end = format(endOfYear(new Date(filter.year, 0, 1)), 'yyyy-MM-dd')
    return transactions.filter((t) => t.date >= start && t.date <= end)
  }

  const start = format(startOfMonth(filter.month), 'yyyy-MM-dd')
  const end = format(endOfMonth(filter.month), 'yyyy-MM-dd')
  return transactions.filter((t) => t.date >= start && t.date <= end)
}

export function computePeriodSummary(
  transactions: Transaction[],
  savingsTotal: number,
  filter: PeriodFilter
): MonthlySummary {
  if (filter.mode === 'month') {
    const y = filter.month.getFullYear()
    const m = filter.month.getMonth()
    const cur = monthTotals(transactions, y, m)
    const prevDate = subMonths(filter.month, 1)
    const prev = monthTotals(transactions, prevDate.getFullYear(), prevDate.getMonth())
    const balance = cur.income - cur.expenses
    const prevBalance = prev.income - prev.expenses
    return {
      totalIncome: cur.income,
      totalExpenses: cur.expenses,
      balance,
      savings: savingsTotal,
      incomeChange: percentChange(cur.income, prev.income),
      expensesChange: percentChange(cur.expenses, prev.expenses),
      balanceChange: percentChange(balance, prevBalance),
      savingsChange: 0,
    }
  }

  if (filter.mode === 'year') {
    const cur = yearTotals(transactions, filter.year)
    const prev = yearTotals(transactions, filter.year - 1)
    const balance = cur.income - cur.expenses
    const prevBalance = prev.income - prev.expenses
    return {
      totalIncome: cur.income,
      totalExpenses: cur.expenses,
      balance,
      savings: savingsTotal,
      incomeChange: percentChange(cur.income, prev.income),
      expensesChange: percentChange(cur.expenses, prev.expenses),
      balanceChange: percentChange(balance, prevBalance),
      savingsChange: 0,
    }
  }

  const cur = allTotals(transactions)
  const balance = cur.income - cur.expenses
  return {
    totalIncome: cur.income,
    totalExpenses: cur.expenses,
    balance,
    savings: savingsTotal,
    incomeChange: 0,
    expensesChange: 0,
    balanceChange: 0,
    savingsChange: 0,
  }
}

export function buildPeriodChartData(
  transactions: Transaction[],
  filter: PeriodFilter
): ChartDataPoint[] {
  if (filter.mode === 'year') {
    const points: ChartDataPoint[] = []
    for (let m = 0; m < 12; m++) {
      const d = new Date(filter.year, m, 1)
      const label = d.toLocaleString('en-IN', { month: 'short' })
      const totals = monthTotals(transactions, filter.year, m)
      points.push({ month: label, income: totals.income, expenses: totals.expenses })
    }
    return points
  }

  if (filter.mode === 'all') {
    const monthKeys = new Set<string>()
    transactions.forEach((t) => {
      const d = new Date(t.date)
      monthKeys.add(`${d.getFullYear()}-${d.getMonth()}`)
    })
    const sorted = [...monthKeys].sort((a, b) => {
      const [ay, am] = a.split('-').map(Number)
      const [by, bm] = b.split('-').map(Number)
      return ay !== by ? ay - by : am - bm
    })
    const last12 = sorted.slice(-12)
    return last12.map((key) => {
      const [y, m] = key.split('-').map(Number)
      const d = new Date(y, m, 1)
      const label = d.toLocaleString('en-IN', { month: 'short', year: '2-digit' })
      const totals = monthTotals(transactions, y, m)
      return { month: label, income: totals.income, expenses: totals.expenses }
    })
  }

  const points: ChartDataPoint[] = []
  for (let i = 5; i >= 0; i--) {
    const d = subMonths(filter.month, i)
    const label = d.toLocaleString('en-IN', { month: 'short' })
    const totals = monthTotals(transactions, d.getFullYear(), d.getMonth())
    points.push({ month: label, income: totals.income, expenses: totals.expenses })
  }
  return points
}

export function buildExpenseBreakdown(
  categories: Category[],
  scoped: Transaction[]
) {
  const spent: Record<string, number> = {}
  scoped
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      spent[t.categoryId] = (spent[t.categoryId] ?? 0) + clampAmount(t.amount)
    })
  const total = Object.values(spent).reduce((s, v) => s + v, 0)
  if (total === 0) return []
  return categories
    .filter((c) => spent[c.id])
    .map((c) => ({
      name: c.name,
      value: spent[c.id],
      color: c.color,
      percent: Math.round((spent[c.id] / total) * 100),
    }))
    .sort((a, b) => b.value - a.value)
}

export function periodComparisonLabel(filter: PeriodFilter): string {
  if (filter.mode === 'year') return 'vs last year'
  if (filter.mode === 'all') return 'all time'
  return 'vs last month'
}

export function periodHeading(filter: PeriodFilter): string {
  if (filter.mode === 'month') {
    return filter.month.toLocaleString('en-IN', { month: 'long', year: 'numeric' })
  }
  if (filter.mode === 'year') return String(filter.year)
  return 'All time'
}
