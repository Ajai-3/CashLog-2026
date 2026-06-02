import { useMemo, useState } from 'react'
import { useFinance } from '@/features/finance/hooks/useFinance'
import {
  buildExpenseBreakdown,
  buildPeriodChartData,
  computePeriodSummary,
  filterTransactionsByPeriod,
  periodComparisonLabel,
  periodHeading,
  type PeriodFilter,
  type PeriodMode,
} from '@/lib/periodAnalytics'

export function useDashboardPeriod() {
  const { transactions, categories, goals } = useFinance()
  const [filter, setFilter] = useState<PeriodFilter>(() => ({
    mode: 'month',
    month: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
    year: new Date().getFullYear(),
  }))

  const savingsTotal = useMemo(
    () => goals.reduce((s, g) => s + g.currentAmount, 0),
    [goals]
  )

  const scopedTransactions = useMemo(
    () => filterTransactionsByPeriod(transactions, filter),
    [transactions, filter]
  )

  const summary = useMemo(
    () => computePeriodSummary(transactions, savingsTotal, filter),
    [transactions, savingsTotal, filter]
  )

  const chartData = useMemo(
    () => buildPeriodChartData(transactions, filter),
    [transactions, filter]
  )

  const expenseBreakdown = useMemo(
    () => buildExpenseBreakdown(categories, scopedTransactions),
    [categories, scopedTransactions]
  )

  const recentTransactions = useMemo(() => {
    return [...scopedTransactions]
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 6)
  }, [scopedTransactions])

  const setMode = (mode: PeriodMode) => setFilter((f) => ({ ...f, mode }))
  const setMonth = (month: Date) => setFilter((f) => ({ ...f, month }))
  const setYear = (year: number) => setFilter((f) => ({ ...f, year }))

  const monthOptions = useMemo(() => {
    const set = new Set<string>()
    transactions.forEach((t) => set.add(t.date.slice(0, 7)))
    const keys = [...set].sort().reverse()
    if (keys.length === 0) {
      return Array.from({ length: 12 }, (_, i) => {
        const d = new Date()
        d.setDate(1)
        d.setMonth(d.getMonth() - i)
        return d
      })
    }
    return keys.map((k) => {
      const [y, m] = k.split('-').map(Number)
      return new Date(y, m - 1, 1)
    })
  }, [transactions])

  const yearOptions = useMemo(() => {
    const set = new Set<number>()
    transactions.forEach((t) => set.add(new Date(t.date).getFullYear()))
    const years = [...set].sort((a, b) => b - a)
    return years.length > 0 ? years : [new Date().getFullYear()]
  }, [transactions])

  return {
    filter,
    setMode,
    setMonth,
    setYear,
    summary,
    chartData,
    expenseBreakdown,
    recentTransactions,
    periodLabel: periodHeading(filter),
    comparisonLabel: periodComparisonLabel(filter),
    monthOptions,
    yearOptions,
  }
}
