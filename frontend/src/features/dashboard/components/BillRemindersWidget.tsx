import { Link } from 'react-router-dom'
import { differenceInDays, parseISO } from 'date-fns'
import { getBillIcon } from '@/lib/icons'
import { APP_PATHS } from '@/constants/app-routes'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useFinance } from '@/features/finance/hooks/useFinance'
import { cn } from '@/lib/utils'
import { formatInrCard } from '@/lib/currency'

export function BillRemindersWidget() {
  const { bills } = useFinance()

  return (
    <Card className="glass-card flex h-full flex-col">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 border-b border-border/60 pb-4">
        <CardTitle className="text-base">Bill reminders</CardTitle>
        <Button type="button" variant="ghost" size="sm" className="h-8 text-xs" asChild>
          <Link to={APP_PATHS.Bills}>View all</Link>
        </Button>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-3 p-6">
        {bills.map((bill) => {
          const days = Math.max(0, differenceInDays(parseISO(bill.dueDate), new Date()))
          const urgent = days <= 3
          const Icon = getBillIcon(bill.icon)
          return (
            <div
              key={bill.id}
              className={cn(
                'flex items-center gap-3 rounded-xl border p-3 transition-colors',
                urgent ? 'border-destructive/30 bg-destructive/5' : 'border-border bg-muted/20',
              )}
            >
              <div className="rounded-lg bg-primary/10 p-2.5">
                <Icon className="h-4 w-4 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{bill.name}</p>
                <p className={cn('text-xs', urgent ? 'text-destructive' : 'text-muted-foreground')}>
                  {days === 0 ? 'Due today' : `Due in ${days} day${days === 1 ? '' : 's'}`}
                </p>
              </div>
              <p className="shrink-0 text-sm font-semibold tabular-nums">{formatInrCard(bill.amount)}</p>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
