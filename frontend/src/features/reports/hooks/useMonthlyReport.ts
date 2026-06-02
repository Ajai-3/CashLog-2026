import { useMemo, useState } from 'react'
import { format, startOfMonth } from 'date-fns'
import { useFinance } from '@/features/finance/hooks/useFinance'
import { buildPeriodChartData, computePeriodSummary, type PeriodFilter } from '@/lib/periodAnalytics'

export function useMonthlyReport() {
  const { transactions, goals } = useFinance()
  const [selectedMonth, setSelectedMonth] = useState(() =>
    startOfMonth(new Date())
  )

  const filter: PeriodFilter = useMemo(
    () => ({
      mode: 'month',
      month: selectedMonth,
      year: selectedMonth.getFullYear(),
    }),
    [selectedMonth]
  )

  const savingsTotal = useMemo(
    () => goals.reduce((s, g) => s + g.currentAmount, 0),
    [goals]
  )

  const summary = useMemo(
    () => computePeriodSummary(transactions, savingsTotal, filter),
    [transactions, savingsTotal, filter]
  )

  const chartData = useMemo(
    () => buildPeriodChartData(transactions, filter),
    [transactions, filter]
  )

  const monthOptions = useMemo(() => {
    const set = new Set<string>()
    transactions.forEach((t) => set.add(t.date.slice(0, 7)))
    const keys = [...set].sort().reverse()
    if (keys.length === 0) {
      return Array.from({ length: 18 }, (_, i) => {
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

  const savingsRate =
    summary.totalIncome > 0
      ? ((summary.balance / summary.totalIncome) * 100).toFixed(1)
      : '0'

  return {
    totalIncome: summary.totalIncome,
    totalExpenses: summary.totalExpenses,
    netProfit: summary.balance,
    savingsRate,
    chartData,
    selectedMonth,
    setSelectedMonth,
    monthOptions,
    monthKey: format(selectedMonth, 'yyyy-MM'),
    monthLabel: selectedMonth.toLocaleString('en-IN', { month: 'long', year: 'numeric' }),
  }
}
