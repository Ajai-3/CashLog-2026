import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { PageHeader } from '@/components/shared/PageHeader'
import { DonutChartCard } from '@/components/charts/DonutChartCard'
import { ChartTooltip } from '@/components/charts/ChartTooltip'
import { useFinance } from '@/features/finance/hooks/useFinance'
import { CHART_COLORS, chartMargins, formatAxisRupee } from '@/lib/chartTheme'

export function ChartsPage() {
  const { chartData, expenseBreakdown, incomeBreakdown } = useFinance()
  const expenseTrend = chartData.map((d) => ({ month: d.month, amount: d.expenses }))

  return (
    <div>
      <PageHeader title="Analytics" description="Professional insights from your live transaction data" />
      <div className="grid gap-6 lg:grid-cols-2">
        <DonutChartCard
          title="Expense breakdown"
          description="By category"
          data={expenseBreakdown}
          centerLabel="Expenses"
        />
        <DonutChartCard
          title="Income sources"
          description="By category"
          data={incomeBreakdown}
          centerLabel="Income"
        />

        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Income vs Expenses</CardTitle>
            <CardDescription>Monthly comparison</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData} margin={chartMargins} barGap={8}>
                <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: CHART_COLORS.axis, fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: CHART_COLORS.axis, fontSize: 11 }} tickFormatter={formatAxisRupee} axisLine={false} tickLine={false} width={52} />
                <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
                <Legend />
                <Bar dataKey="income" name="Income" fill={CHART_COLORS.incomeGlow} radius={[8, 8, 0, 0]} maxBarSize={48} />
                <Bar dataKey="expenses" name="Expenses" fill={CHART_COLORS.expenseGlow} radius={[8, 8, 0, 0]} maxBarSize={48} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Expense trend</CardTitle>
            <CardDescription>Monthly spending curve</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={expenseTrend} margin={chartMargins}>
                <defs>
                  <linearGradient id="expTrendGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={CHART_COLORS.expense} stopOpacity={0.5} />
                    <stop offset="100%" stopColor={CHART_COLORS.expense} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke={CHART_COLORS.grid} vertical={false} />
                <XAxis dataKey="month" tick={{ fill: CHART_COLORS.axis, fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: CHART_COLORS.axis, fontSize: 11 }} tickFormatter={formatAxisRupee} axisLine={false} tickLine={false} width={52} />
                <Tooltip content={<ChartTooltip />} />
                <Area
                  type="monotone"
                  dataKey="amount"
                  name="Expenses"
                  stroke={CHART_COLORS.expenseGlow}
                  fill="url(#expTrendGrad)"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: CHART_COLORS.expenseGlow }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
