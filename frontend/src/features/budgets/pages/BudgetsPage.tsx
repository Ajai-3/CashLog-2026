import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Plus, Trash2, AlertTriangle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { PageHeader } from '@/components/shared/PageHeader'
import { useFinance } from '@/features/finance/hooks/useFinance'
import { useSensitiveDelete } from '@/hooks/useSensitiveDelete'
import { formatCurrency } from '@/lib/utils'

const schema = z.object({
  categoryId: z.string().min(1),
  limit: z.string().refine((v) => Number(v) > 0),
})

export function BudgetsPage() {
  const { budgets, budgetAlerts, categories, addBudget, deleteBudget: removeBudget, getCategoryById } = useFinance()
  const sensitive = useSensitiveDelete()
  const expenseCats = categories.filter((c) => c.type === 'expense')
  const [open, setOpen] = useState(false)
  const { handleSubmit, control, reset } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { categoryId: '', limit: '' },
  })

  const onSubmit = handleSubmit((data) => {
    addBudget({ categoryId: data.categoryId, limit: Number(data.limit) })
    reset()
    setOpen(false)
  })

  return (
    <div>
      <PageHeader title="Budgets & Alerts" description="Limits update automatically from your expenses" actions={
        <Button type="button" onClick={() => setOpen(true)}><Plus className="h-4 w-4" /> Set Budget</Button>
      } />
      <div className="mb-6 grid gap-4 md:grid-cols-2">
        {budgets.map((b) => {
          const cat = getCategoryById(b.categoryId)
          const pct = Math.min(100, Math.round((b.spent / b.limit) * 100))
          const over = b.spent > b.limit
          return (
            <Card key={b.id} className="glass-card">
              <CardHeader className="flex flex-row justify-between pb-2">
                <CardTitle className="text-base">{cat?.name ?? b.categoryId}</CardTitle>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    const name = getCategoryById(b.categoryId)?.name ?? 'this'
                    sensitive.deleteBudget(name, () => removeBudget(b.id))
                  }}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </CardHeader>
              <CardContent>
                <Progress value={pct} className={over ? '[&>div]:bg-destructive' : pct >= 80 ? '[&>div]:bg-amber-500' : ''} />
                <div className="mt-2 flex justify-between text-sm">
                  <span>{formatCurrency(b.spent)} spent</span>
                  <span className="text-muted-foreground">of {formatCurrency(b.limit)}</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{pct}% used</p>
              </CardContent>
            </Card>
          )
        })}
      </div>
      {budgetAlerts.length > 0 && (
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              Budget Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {budgetAlerts.map((alert) => (
              <div key={alert.id} className="flex items-center justify-between rounded-lg border border-border/60 p-3">
                <span className="text-sm">{alert.message}</span>
                <Badge variant={alert.severity === 'danger' ? 'destructive' : 'secondary'}>{alert.severity}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>New Budget Limit</DialogTitle></DialogHeader>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Category</Label>
              <Controller control={control} name="categoryId" render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger><SelectValue placeholder="Expense category" /></SelectTrigger>
                  <SelectContent>{expenseCats.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent>
                </Select>
              )} />
            </div>
            <div className="space-y-2">
              <Label>Monthly Limit (₹)</Label>
              <Controller control={control} name="limit" render={({ field }) => <Input type="number" placeholder="12000" {...field} />} />
            </div>
            <Button type="submit" className="w-full">Save Budget</Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
