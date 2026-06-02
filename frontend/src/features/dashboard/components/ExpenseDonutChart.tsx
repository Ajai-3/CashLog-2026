import { DonutChartCard } from '@/components/charts/DonutChartCard'
import type { CategoryBreakdown } from '@/types'

interface ExpenseDonutChartProps {
  expenseBreakdown: CategoryBreakdown[]
}

export function ExpenseDonutChart({ expenseBreakdown }: ExpenseDonutChartProps) {
  return (
    <DonutChartCard
      title="Expenses by Category"
      description="Where your money goes this period"
      data={expenseBreakdown}
      centerLabel="Total spent"
    />
  )
}
