import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { DonutTooltip } from './ChartTooltip'
import { formatCurrency } from '@/lib/utils'
import type { CategoryBreakdown } from '@/types'

interface DonutChartCardProps {
  title: string
  description?: string
  data: CategoryBreakdown[]
  centerLabel?: string
}

export function DonutChartCard({ title, description, data, centerLabel = 'Total' }: DonutChartCardProps) {
  const display = data.length > 0 ? data : [{ name: 'No data', value: 1, color: '#444', percent: 100 }]
  const total = display.reduce((s, d) => s + d.value, 0)

  return (
    <Card className="glass-card h-full w-full overflow-hidden">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <div className="relative">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={display}
                cx="50%"
                cy="50%"
                innerRadius={72}
                outerRadius={108}
                paddingAngle={3}
                dataKey="value"
                strokeWidth={0}
                cornerRadius={6}
              >
                {display.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<DonutTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{centerLabel}</p>
            <p className="text-xl font-bold">{formatCurrency(total)}</p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {display.slice(0, 6).map((item) => (
            <div key={item.name} className="flex items-center gap-2 rounded-lg bg-muted/30 px-2 py-1.5 text-xs">
              <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: item.color }} />
              <span className="truncate text-muted-foreground">{item.name}</span>
              <span className="ml-auto font-medium">{item.percent}%</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
