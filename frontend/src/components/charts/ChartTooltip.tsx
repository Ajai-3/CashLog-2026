import { formatCurrency } from '@/lib/utils'
import { CHART_COLORS } from '@/lib/chartTheme'

interface PayloadItem {
  name?: string
  value?: number
  color?: string
  dataKey?: string
}

interface ChartTooltipProps {
  active?: boolean
  payload?: PayloadItem[]
  label?: string
}

export function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null

  return (
    <div
      className="rounded-xl border px-4 py-3 shadow-2xl backdrop-blur-md"
      style={{
        background: CHART_COLORS.tooltipBg,
        borderColor: CHART_COLORS.tooltipBorder,
      }}
    >
      {label && <p className="mb-2 text-xs font-medium text-muted-foreground">{label}</p>}
      <div className="space-y-1.5">
        {payload.map((entry, i) => (
          <div key={i} className="flex items-center justify-between gap-6 text-sm">
            <span className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: entry.color ?? CHART_COLORS.primary }}
              />
              <span className="text-foreground/90">{entry.name ?? entry.dataKey}</span>
            </span>
            <span className="font-semibold tabular-nums">
              {formatCurrency(Number(entry.value ?? 0))}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function DonutTooltip({ active, payload }: ChartTooltipProps) {
  if (!active || !payload?.[0]) return null
  const item = payload[0]
  return (
    <div
      className="rounded-lg border px-3 py-2 shadow-xl"
      style={{ background: CHART_COLORS.tooltipBg, borderColor: CHART_COLORS.tooltipBorder }}
    >
      <p className="text-sm font-medium">{item.name}</p>
      <p className="text-lg font-bold text-primary">{formatCurrency(Number(item.value))}</p>
    </div>
  )
}
