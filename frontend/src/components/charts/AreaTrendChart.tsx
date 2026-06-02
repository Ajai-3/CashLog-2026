import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { ChartTooltip } from './ChartTooltip'
import { CHART_COLORS, chartMargins, formatAxisRupee } from '@/lib/chartTheme'
import type { ChartDataPoint } from '@/types'

interface AreaTrendChartProps {
  title: string
  description?: string
  data: ChartDataPoint[]
  badge?: React.ReactNode
}

export function AreaTrendChart({ title, description, data, badge }: AreaTrendChartProps) {
  return (
    <Card className="glass-card col-span-1 overflow-hidden lg:col-span-2">
      <CardHeader className="flex flex-row items-start justify-between pb-2">
        <div>
          <CardTitle>{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </div>
        {badge}
      </CardHeader>
      <CardContent className="pb-4">
        <ResponsiveContainer width="100%" height={320}>
          <AreaChart data={data} margin={chartMargins}>
            <defs>
              <linearGradient id="gradIncome" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={CHART_COLORS.income} stopOpacity={0.45} />
                <stop offset="100%" stopColor={CHART_COLORS.income} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradExpense" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={CHART_COLORS.expense} stopOpacity={0.4} />
                <stop offset="100%" stopColor={CHART_COLORS.expense} stopOpacity={0} />
              </linearGradient>
              <filter id="glowIncome" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="4 4" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: CHART_COLORS.axis, fontSize: 12 }}
              tickLine={false}
              axisLine={false}
              dy={8}
            />
            <YAxis
              tick={{ fill: CHART_COLORS.axis, fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={formatAxisRupee}
              width={56}
            />
            <Tooltip content={<ChartTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1 }} />
            <Legend
              wrapperStyle={{ paddingTop: 16 }}
              formatter={(value) => <span className="text-sm text-muted-foreground">{value}</span>}
            />
            <Area
              type="monotone"
              dataKey="income"
              name="Income"
              stroke={CHART_COLORS.incomeGlow}
              fill="url(#gradIncome)"
              strokeWidth={2.5}
              dot={{ r: 3, fill: CHART_COLORS.incomeGlow, strokeWidth: 0 }}
              activeDot={{ r: 6, fill: CHART_COLORS.income, stroke: '#fff', strokeWidth: 2 }}
            />
            <Area
              type="monotone"
              dataKey="expenses"
              name="Expenses"
              stroke={CHART_COLORS.expenseGlow}
              fill="url(#gradExpense)"
              strokeWidth={2.5}
              dot={{ r: 3, fill: CHART_COLORS.expenseGlow, strokeWidth: 0 }}
              activeDot={{ r: 6, fill: CHART_COLORS.expense, stroke: '#fff', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
