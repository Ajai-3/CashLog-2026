import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, Pencil, Plus, Trash2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { DatePicker } from '@/components/shared/DatePicker'
import { PageHeader } from '@/components/shared/PageHeader'
import { FormFieldError } from '@/components/shared/FormFieldError'
import { useFinance } from '@/features/finance/hooks/useFinance'
import { useSensitiveDelete } from '@/hooks/useSensitiveDelete'
import { useConfirm } from '@/hooks/useConfirm'
import { formatCurrency, formatCurrencyFull, formatDate } from '@/lib/utils'
import { goalDepositSchema, goalFormSchema, type GoalFormValues } from '../validation/goal.schema'

export function GoalsPage() {
  const { goals, addGoal, updateGoal, deleteGoal: removeGoal, updateGoalAmount, getEditLogs } =
    useFinance()
  const sensitive = useSensitiveDelete()
  const { confirm } = useConfirm()
  const [open, setOpen] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)
  const [viewId, setViewId] = useState<string | null>(null)
  const [depositFor, setDepositFor] = useState<string | null>(null)
  const [depositAmount, setDepositAmount] = useState('')

  const { register, handleSubmit, control, reset, formState: { errors } } = useForm<GoalFormValues>({
    resolver: zodResolver(goalFormSchema),
    defaultValues: { title: '', targetAmount: '', currentAmount: '0', targetDate: '' },
  })

  const viewGoal = goals.find((g) => g.id === viewId)

  const openCreate = () => {
    setEditId(null)
    reset({ title: '', targetAmount: '', currentAmount: '0', targetDate: '' })
    setOpen(true)
  }

  const openEdit = (goal: (typeof goals)[0]) => {
    setEditId(goal.id)
    reset({
      title: goal.title,
      targetAmount: String(goal.targetAmount),
      currentAmount: String(goal.currentAmount),
      targetDate: goal.targetDate,
    })
    setOpen(true)
  }

  const onSubmit = handleSubmit((data) => {
    const payload = {
      title: data.title,
      targetAmount: Number(data.targetAmount),
      currentAmount: Number(data.currentAmount),
      targetDate: data.targetDate,
    }
    if (editId) {
      updateGoal(editId, payload)
    } else {
      addGoal(payload)
    }
    setOpen(false)
    setEditId(null)
    reset()
  })

  const submitDeposit = () => {
    const goal = goals.find((g) => g.id === depositFor)
    if (!goal) return
    const parsed = goalDepositSchema.safeParse({ amount: depositAmount })
    if (!parsed.success) return
    const add = Number(parsed.data.amount)
    confirm({
      title: 'Add to savings?',
      description: `Add ${formatCurrencyFull(add)} to "${goal.title}"?`,
      confirmLabel: 'Add',
      onConfirm: () => {
        updateGoalAmount(goal.id, goal.currentAmount + add)
        setDepositFor(null)
        setDepositAmount('')
      },
    })
  }

  return (
    <div>
      <PageHeader
        title="Savings Goals"
        description="Set targets and track progress in ₹"
        actions={
          <Button type="button" onClick={openCreate}>
            <Plus className="h-4 w-4" /> New Goal
          </Button>
        }
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {goals.map((goal) => {
          const pct = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100))
          return (
            <Card key={goal.id} className="glass-card">
              <CardHeader className="flex flex-row items-start justify-between gap-2">
                <CardTitle className="text-base leading-snug">{goal.title}</CardTitle>
                <div className="flex shrink-0 gap-1">
                  <Button type="button" variant="ghost" size="icon" onClick={() => setViewId(goal.id)}>
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button type="button" variant="ghost" size="icon" onClick={() => openEdit(goal)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => sensitive.deleteGoal(goal.title, () => removeGoal(goal.id))}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <Progress value={pct} className="h-2" />
                <div className="flex justify-between text-sm">
                  <span className="truncate">{formatCurrency(goal.currentAmount)}</span>
                  <span className="text-muted-foreground">{formatCurrency(goal.targetAmount)}</span>
                </div>
                <Button
                  type="button"
                  variant="secondary"
                  className="w-full"
                  onClick={() => {
                    setDepositFor(goal.id)
                    setDepositAmount('')
                  }}
                >
                  Add money
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editId ? 'Edit goal' : 'Create goal'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input {...register('title')} />
              <FormFieldError message={errors.title?.message} />
            </div>
            <div className="space-y-2">
              <Label>Target (₹)</Label>
              <Input type="number" {...register('targetAmount')} />
              <FormFieldError message={errors.targetAmount?.message} />
            </div>
            <div className="space-y-2">
              <Label>Saved so far (₹)</Label>
              <Input type="number" {...register('currentAmount')} />
            </div>
            <div className="space-y-2">
              <Label>Target date</Label>
              <Controller
                control={control}
                name="targetDate"
                render={({ field }) => (
                  <DatePicker value={field.value} onChange={field.onChange} inDialog />
                )}
              />
            </div>
            <Button type="submit" className="w-full">
              {editId ? 'Save' : 'Create'}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!depositFor} onOpenChange={() => setDepositFor(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add savings</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              type="number"
              placeholder="Amount ₹"
              value={depositAmount}
              onChange={(e) => setDepositAmount(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  submitDeposit()
                }
              }}
            />
            <Button type="button" className="w-full" onClick={submitDeposit}>
              Continue
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={!!viewId} onOpenChange={() => setViewId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{viewGoal?.title}</DialogTitle>
          </DialogHeader>
          {viewGoal && (
            <div className="space-y-3 text-sm">
              <p>
                Progress: {formatCurrencyFull(viewGoal.currentAmount)} /{' '}
                {formatCurrencyFull(viewGoal.targetAmount)}
              </p>
              <p>Target date: {formatDate(viewGoal.targetDate)}</p>
              {getEditLogs('goal', viewGoal.id).length > 0 && (
                <div>
                  <p className="font-medium">Edit history</p>
                  <ul className="mt-2 max-h-32 space-y-1 overflow-y-auto text-xs">
                    {getEditLogs('goal', viewGoal.id).map((log) => (
                      <li key={log.id} className="rounded border p-2">
                        {formatDate(log.createdAt)}
                        {Object.entries(log.changes).map(([k, v]) => (
                          <p key={k}>
                            {k}: {v.from} → {v.to}
                          </p>
                        ))}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
