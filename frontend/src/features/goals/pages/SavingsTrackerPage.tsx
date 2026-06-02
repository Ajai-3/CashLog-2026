import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { PageHeader } from '@/components/shared/PageHeader'
import { useFinance } from '@/features/finance/hooks/useFinance'
import { useSavingsStats } from '../hooks/useSavingsStats'
import { formatCurrency } from '@/lib/utils'

export function SavingsTrackerPage() {
  const { goals } = useFinance()
  const stats = useSavingsStats(goals)

  return (
    <div>
      <PageHeader title="Savings Tracker" description="Live totals from your savings goals (₹)" />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Saved', value: formatCurrency(stats.totalSaved), accent: 'text-primary' },
          { label: 'Active Goals', value: String(stats.goalCount), accent: '' },
          { label: 'Completed', value: String(stats.completed), accent: '' },
          { label: 'Avg Progress', value: `${stats.avgProgress}%`, accent: 'text-purple-400' },
        ].map((s) => (
          <Card key={s.label} className="glass-card">
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className={`mt-2 text-2xl font-bold ${s.accent}`}>{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="space-y-4">
        {goals.map((goal) => {
          const pct = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100))
          return (
            <Card key={goal.id} className="glass-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">{goal.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <Progress value={pct} className="mb-2 h-2" />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>{formatCurrency(goal.currentAmount)} saved</span>
                  <span>{pct}% of {formatCurrency(goal.targetAmount)}</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
