import { AreaTrendChart } from '@/components/charts/AreaTrendChart'
import { formatInrCard } from '@/lib/currency'
import type { ChartDataPoint } from '@/types'

interface IncomeExpenseChartProps {
  chartData: ChartDataPoint[]
  balance: number
}

export function IncomeExpenseChart({ chartData, balance }: IncomeExpenseChartProps) {
  return (
    <AreaTrendChart
      title="Income vs Expenses"
      description="Cash flow trend"
      data={chartData}
      badge={
        <div className="rounded-xl border border-primary/20 bg-gradient-to-br from-primary/20 to-transparent px-4 py-2 text-right">
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Net balance</p>
          <p className="text-xl font-bold text-primary">{formatInrCard(balance)}</p>
        </div>
      }
    />
  )
}
