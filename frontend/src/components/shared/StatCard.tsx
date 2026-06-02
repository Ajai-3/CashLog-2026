import type { LucideIcon } from 'lucide-react'
import { Line, LineChart, ResponsiveContainer } from 'recharts'
import { Card, CardContent } from '@/components/ui/card'
import { cn, formatPercent } from '@/lib/utils'
import { formatInrCard } from '@/lib/currency'

interface StatCardProps {
  title: string
  value: number
  change: number
  icon: LucideIcon
  accent?: 'primary' | 'destructive' | 'blue' | 'purple'
  comparisonLabel?: string
}

const accents = {
  primary: { icon: 'text-primary', bg: 'bg-primary/10', stroke: '#22c55e' },
  destructive: { icon: 'text-destructive', bg: 'bg-destructive/10', stroke: '#ef4444' },
  blue: { icon: 'text-blue-400', bg: 'bg-blue-500/10', stroke: '#3b82f6' },
  purple: { icon: 'text-purple-400', bg: 'bg-purple-500/10', stroke: '#a855f7' },
}

function sparkData(change: number) {
  const base = 50
  const delta = Math.min(30, Math.abs(change) * 2)
  return [
    { v: base },
    { v: base + (change >= 0 ? delta * 0.3 : -delta * 0.2) },
    { v: base + (change >= 0 ? delta * 0.6 : -delta * 0.5) },
    { v: base + (change >= 0 ? delta : -delta) },
    { v: base + (change >= 0 ? delta * 0.8 : -delta * 0.7) },
    { v: base + (change >= 0 ? delta * 0.4 : -delta * 0.3) },
  ]
}

export function StatCard({
  title,
  value,
  change,
  icon: Icon,
  accent = 'primary',
  comparisonLabel = 'vs last month',
}: StatCardProps) {
  const a = accents[accent]
  const trend = sparkData(change)

  return (
    <Card className="glass-card overflow-hidden transition-transform hover:scale-[1.01]">
      <CardContent className="p-4 sm:p-6">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="mt-1 truncate text-xl font-bold tracking-tight sm:text-2xl">
              {formatInrCard(value)}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              <span className={change >= 0 ? 'text-primary' : 'text-destructive'}>
                {formatPercent(change)}
              </span>{' '}
              {comparisonLabel}
            </p>
          </div>
          <div className={cn('shrink-0 rounded-xl p-2.5 sm:p-3', a.bg)}>
            <Icon className={cn('h-5 w-5', a.icon)} />
          </div>
        </div>
        <div className="mt-3 h-10 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trend}>
              <Line
                type="monotone"
                dataKey="v"
                stroke={a.stroke}
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
