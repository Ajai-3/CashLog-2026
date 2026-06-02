import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { format } from 'date-fns'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { PageHeader } from '@/components/shared/PageHeader'
import { ChartTooltip } from '@/components/charts/ChartTooltip'
import { formatCurrency } from '@/lib/utils'
import { useMonthlyReport } from '../hooks/useMonthlyReport'
import { CHART_COLORS, chartMargins, formatAxisRupee } from '@/lib/chartTheme'

export function ReportsPage() {
  const {
    totalIncome,
    totalExpenses,
    netProfit,
    savingsRate,
    chartData,
    monthKey,
    monthLabel,
    setSelectedMonth,
    monthOptions,
  } = useMonthlyReport()

  const trendData = chartData.map((d) => ({
    ...d,
    net: d.income - d.expenses,
  }))

  return (
    <div>
      <PageHeader
        title="Monthly Reports"
        description="Income, expenses, and savings for a selected month"
        actions={
          <Select
            value={monthKey}
            onValueChange={(v) => {
              const [y, m] = v.split('-').map(Number)
              setSelectedMonth(new Date(y, m - 1, 1))
            }}
          >
            <SelectTrigger className="h-9 w-[200px]">
              <SelectValue placeholder="Select month" />
            </SelectTrigger>
            <SelectContent>
              {monthOptions.map((d) => (
                <SelectItem key={format(d, 'yyyy-MM')} value={format(d, 'yyyy-MM')}>
                  {d.toLocaleString('en-IN', { month: 'long', year: 'numeric' })}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        }
      />
      <p className="-mt-4 mb-6 text-sm text-muted-foreground">Showing: {monthLabel}</p>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Income', value: formatCurrency(totalIncome), className: 'text-primary' },
          { label: 'Total Expenses', value: formatCurrency(totalExpenses), className: 'text-destructive' },
          { label: 'Net Profit', value: formatCurrency(netProfit), className: '' },
          { label: 'Savings Rate', value: `${savingsRate}%`, className: 'text-purple-400' },
        ].map((item) => (
          <Card key={item.label} className="glass-card">
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">{item.label}</p>
              <p className={`mt-2 text-2xl font-bold ${item.className}`}>{item.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Income vs Expenses</CardTitle>
          <CardDescription>
            Six-month view ending {monthLabel} — bars for income & expenses, line for net
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={380}>
            <ComposedChart data={trendData} margin={chartMargins} barGap={6}>
              <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fill: CHART_COLORS.axis, fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tickFormatter={formatAxisRupee}
                tick={{ fill: CHART_COLORS.axis, fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                width={56}
              />
              <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
              <Legend />
              <Bar
                dataKey="income"
                name="Income"
                fill={CHART_COLORS.incomeGlow}
                radius={[6, 6, 0, 0]}
                maxBarSize={44}
              />
              <Bar
                dataKey="expenses"
                name="Expenses"
                fill={CHART_COLORS.expenseGlow}
                radius={[6, 6, 0, 0]}
                maxBarSize={44}
              />
              <Line
                type="monotone"
                dataKey="net"
                name="Net"
                stroke="#a855f7"
                strokeWidth={2.5}
                dot={{ r: 4, fill: '#a855f7' }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
