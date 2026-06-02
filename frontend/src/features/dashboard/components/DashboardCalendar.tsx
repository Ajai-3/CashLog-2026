import { useMemo, useState } from 'react'
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, parseISO } from 'date-fns'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar } from '@/components/ui/calendar'
import { ChartTooltip } from '@/components/charts/ChartTooltip'
import { useFinance } from '@/features/finance/hooks/useFinance'
import { formatInrCard, formatInrFull } from '@/lib/currency'
import { CHART_COLORS } from '@/lib/chartTheme'
export function DashboardCalendar() {
  const { transactions, bills } = useFinance()
  const [month, setMonth] = useState<Date>(new Date())
  const [selected, setSelected] = useState<Date | undefined>(new Date())

  const selectedKey = selected ? format(selected, 'yyyy-MM-dd') : ''

  const dayTotals = useMemo(() => {
    const map: Record<string, { income: number; expense: number }> = {}
    transactions.forEach((t) => {
      if (!map[t.date]) map[t.date] = { income: 0, expense: 0 }
      if (t.type === 'income') map[t.date].income += t.amount
      else map[t.date].expense += t.amount
    })
    return map
  }, [transactions])

  const monthChartData = useMemo(() => {
    const start = startOfMonth(month)
    const end = endOfMonth(month)
    return eachDayOfInterval({ start, end }).map((day) => {
      const key = format(day, 'yyyy-MM-dd')
      const totals = dayTotals[key]
      return {
        day: format(day, 'd'),
        income: totals?.income ?? 0,
        expense: totals?.expense ?? 0,
      }
    })
  }, [month, dayTotals])

  const dueBills = useMemo(
    () => bills.filter((b) => b.dueDate === selectedKey),
    [bills, selectedKey]
  )

  const totals = dayTotals[selectedKey]
  const monthIncome = monthChartData.reduce((s, d) => s + d.income, 0)
  const monthExpense = monthChartData.reduce((s, d) => s + d.expense, 0)

  const modifiers = useMemo(() => {
    const withIncome: Date[] = []
    const withExpense: Date[] = []
    const withBill: Date[] = []

    Object.entries(dayTotals).forEach(([key, v]) => {
      const d = parseISO(key)
      if (!isSameMonth(d, month)) return
      if (v.income > 0) withIncome.push(d)
      if (v.expense > 0) withExpense.push(d)
    })

    bills.forEach((b) => {
      const d = parseISO(b.dueDate)
      if (isSameMonth(d, month)) withBill.push(d)
    })

    return { withIncome, withExpense, withBill }
  }, [dayTotals, bills, month])

  return (
    <Card className="glass-card overflow-hidden">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Calendar & cash flow</CardTitle>
        <p className="text-sm text-muted-foreground">
          Month total: {formatInrCard(monthIncome)} income · {formatInrCard(monthExpense)} expenses
        </p>
      </CardHeader>
      <CardContent className="grid gap-6 lg:grid-cols-[minmax(0,300px)_1fr]">
        <div className="cashlog-calendar rounded-xl border border-border/60 bg-card/50 p-3">
          <Calendar
            mode="single"
            selected={selected}
            onSelect={setSelected}
            month={month}
            onMonthChange={setMonth}
            modifiers={modifiers}
            modifiersClassNames={{
              withIncome: 'cashlog-day-income',
              withExpense: 'cashlog-day-expense',
              withBill: 'cashlog-day-bill',
            }}
            className="mx-auto w-full"
          />
          <div className="mt-3 flex flex-wrap gap-3 border-t border-border/50 px-1 pt-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" /> Income
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-red-500" /> Expense
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full ring-2 ring-amber-500/80" /> Bill due
            </span>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          <div className="rounded-xl border border-border/60 bg-card/50 p-4">
            <p className="mb-3 text-sm font-medium">Daily flow this month</p>
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthChartData} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
                  <XAxis
                    dataKey="day"
                    tick={{ fontSize: 10, fill: CHART_COLORS.axis }}
                    axisLine={false}
                    tickLine={false}
                    interval="preserveStartEnd"
                  />
                  <YAxis
                    tick={{ fontSize: 10, fill: CHART_COLORS.axis }}
                    tickFormatter={(v) => formatInrCard(Number(v))}
                    width={52}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    content={<ChartTooltip />}
                    labelFormatter={(label) => `Day ${label}`}
                    cursor={{ fill: 'rgba(255,255,255,0.04)' }}
                  />
                  <Bar
                    dataKey="income"
                    name="Income"
                    fill={CHART_COLORS.incomeGlow}
                    radius={[2, 2, 0, 0]}
                    maxBarSize={10}
                  />
                  <Bar
                    dataKey="expense"
                    name="Expense"
                    fill={CHART_COLORS.expenseGlow}
                    radius={[2, 2, 0, 0]}
                    maxBarSize={10}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-xl border border-border/60 bg-muted/20 p-4 text-sm">
            <p className="font-medium">
              {selected?.toLocaleDateString('en-IN', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
              })}
            </p>
            {totals ? (
              <div className="mt-2 space-y-1">
                <p className="text-emerald-500">Income: {formatInrFull(totals.income)}</p>
                <p className="text-red-500">Expenses: {formatInrFull(totals.expense)}</p>
                <p className="text-muted-foreground">
                  Net: {formatInrFull(totals.income - totals.expense)}
                </p>
              </div>
            ) : (
              <p className="mt-2 text-muted-foreground">No transactions this day</p>
            )}
            {dueBills.length > 0 && (
              <div className="mt-3 border-t border-border/60 pt-3">
                <p className="mb-1 font-medium text-amber-500">Bills due</p>
                <ul className="space-y-1">
                  {dueBills.map((b) => (
                    <li key={b.id} className="flex justify-between gap-2 text-muted-foreground">
                      <span>{b.name}</span>
                      <span className="shrink-0 font-medium text-foreground">
                        {formatInrFull(b.amount)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
