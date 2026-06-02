import { Link } from 'react-router-dom'
import { Landmark, Target } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useFinance } from '@/features/finance/hooks/useFinance'
import { APP_PATHS } from '@/constants/app-routes'
import { formatInrCard } from '@/lib/currency'

export function GoalsLoanWidgets() {
  const { goals, loans } = useFinance()
  const loan = loans[0]
  const topGoals = goals.slice(0, 2)

  return (
    <Card className="glass-card flex h-full flex-col">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 border-b border-border/60 pb-4">
        <CardTitle className="text-base">Goals & loans</CardTitle>
        <Button type="button" variant="ghost" size="sm" className="h-8 text-xs" asChild>
          <Link to={APP_PATHS.Goals}>Manage</Link>
        </Button>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-0 p-0">
        <div className="space-y-4 p-6">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            <Target className="h-3.5 w-3.5 text-primary" />
            Savings goals
          </div>
          {topGoals.length === 0 ? (
            <p className="text-sm text-muted-foreground">No savings goals yet.</p>
          ) : (
            topGoals.map((goal, index) => {
              const pct = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100))
              return (
                <div key={goal.id}>
                  {index > 0 && <Separator className="mb-4" />}
                  <div className="mb-2 flex justify-between gap-2 text-sm">
                    <span className="font-medium">{goal.title}</span>
                    <span className="shrink-0 text-muted-foreground">{pct}%</span>
                  </div>
                  <Progress value={pct} className="h-2" />
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {formatInrCard(goal.currentAmount)} of {formatInrCard(goal.targetAmount)}
                  </p>
                </div>
              )
            })
          )}
        </div>

        {loan && (
          <>
            <Separator />
            <div className="space-y-3 p-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  <Landmark className="h-3.5 w-3.5 text-primary" />
                  Active loan
                </div>
                <Badge variant="outline" className="text-[10px]">
                  {loan.status}
                </Badge>
              </div>
              <p className="text-sm font-semibold">{loan.name}</p>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="rounded-lg bg-muted/30 px-3 py-2">
                  <p className="text-[10px] uppercase text-muted-foreground">Remaining</p>
                  <p className="font-medium">{formatInrCard(loan.remainingBalance)}</p>
                </div>
                <div className="rounded-lg bg-muted/30 px-3 py-2">
                  <p className="text-[10px] uppercase text-muted-foreground">Monthly</p>
                  <p className="font-medium">{formatInrCard(loan.monthlyPayment)}</p>
                </div>
                <div className="rounded-lg bg-muted/30 px-3 py-2">
                  <p className="text-[10px] uppercase text-muted-foreground">Rate</p>
                  <p className="font-medium">{loan.interestRate}%</p>
                </div>
                <div className="rounded-lg bg-muted/30 px-3 py-2">
                  <p className="text-[10px] uppercase text-muted-foreground">Payoff</p>
                  <p className="font-medium">{loan.payoffDate}</p>
                </div>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
