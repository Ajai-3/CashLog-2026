import { format } from 'date-fns'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import type { PeriodFilter, PeriodMode } from '@/lib/periodAnalytics'

interface PeriodFilterBarProps {
  filter: PeriodFilter
  onModeChange: (mode: PeriodMode) => void
  onMonthChange: (month: Date) => void
  onYearChange: (year: number) => void
  monthOptions?: Date[]
  yearOptions?: number[]
}

const MODES: { value: PeriodMode; label: string }[] = [
  { value: 'month', label: 'This month' },
  { value: 'year', label: 'Year' },
  { value: 'all', label: 'All time' },
]

export function PeriodFilterBar({
  filter,
  onModeChange,
  onMonthChange,
  onYearChange,
  monthOptions,
  yearOptions,
}: PeriodFilterBarProps) {
  const months =
    monthOptions ??
    Array.from({ length: 12 }, (_, i) => {
      const d = new Date()
      d.setDate(1)
      d.setMonth(d.getMonth() - i)
      return d
    })

  const years =
    yearOptions ??
    Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i)

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex rounded-lg border border-border/60 p-0.5">
        {MODES.map((m) => (
          <Button
            key={m.value}
            type="button"
            size="sm"
            variant={filter.mode === m.value ? 'default' : 'ghost'}
            className="h-8 px-3 text-xs"
            onClick={() => onModeChange(m.value)}
          >
            {m.label}
          </Button>
        ))}
      </div>

      {filter.mode === 'month' && (
        <Select
          value={format(filter.month, 'yyyy-MM')}
          onValueChange={(v) => {
            const [y, m] = v.split('-').map(Number)
            onMonthChange(new Date(y, m - 1, 1))
          }}
        >
          <SelectTrigger className="h-9 w-[160px]">
            <SelectValue placeholder="Month" />
          </SelectTrigger>
          <SelectContent>
            {months.map((d) => (
              <SelectItem key={format(d, 'yyyy-MM')} value={format(d, 'yyyy-MM')}>
                {d.toLocaleString('en-IN', { month: 'long', year: 'numeric' })}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}

      {filter.mode === 'year' && (
        <Select
          value={String(filter.year)}
          onValueChange={(v) => onYearChange(Number(v))}
        >
          <SelectTrigger className="h-9 w-[120px]">
            <SelectValue placeholder="Year" />
          </SelectTrigger>
          <SelectContent>
            {years.map((y) => (
              <SelectItem key={y} value={String(y)}>
                {y}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </div>
  )
}
