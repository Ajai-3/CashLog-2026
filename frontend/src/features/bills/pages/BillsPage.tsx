import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { differenceInDays, parseISO } from 'date-fns'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { DatePicker } from '@/components/shared/DatePicker'
import { PageHeader } from '@/components/shared/PageHeader'
import { IconPicker } from '@/components/shared/IconPicker'
import { getBillIcon, resolveBillIconName } from '@/lib/icons'
import { useFinance } from '@/features/finance/hooks/useFinance'
import { useSensitiveDelete } from '@/hooks/useSensitiveDelete'
import { formatCurrency, formatDate } from '@/lib/utils'
import { FormFieldError } from '@/components/shared/FormFieldError'
import { BILL_ICON_OPTIONS, DEFAULT_BILL_ICON } from '@/constants/lucide-icon-options'

const schema = z.object({
  name: z.string().min(2, 'Bill name must be at least 2 characters'),
  amount: z
    .string()
    .refine((v) => Number.isFinite(Number(v)) && Number(v) > 0, 'Enter a valid amount'),
  dueDate: z.string().min(1, 'Due date is required'),
  icon: z.string().min(1, 'Pick an icon'),
})

export function BillsPage() {
  const { bills, addBill, updateBill, deleteBill: removeBill } = useFinance()
  const sensitive = useSensitiveDelete()
  const [open, setOpen] = useState(false)
  const [editingBillId, setEditingBillId] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: '', amount: '', dueDate: '', icon: DEFAULT_BILL_ICON },
  })

  const openCreate = () => {
    setEditingBillId(null)
    reset({ name: '', amount: '', dueDate: '', icon: DEFAULT_BILL_ICON })
    setOpen(true)
  }

  const openEdit = (bill: (typeof bills)[number]) => {
    setEditingBillId(bill.id)
    reset({
      name: bill.name,
      amount: String(bill.amount),
      dueDate: bill.dueDate,
      icon: resolveBillIconName(bill.icon),
    })
    setOpen(true)
  }

  const onSubmit = handleSubmit((data) => {
    const payload = {
      name: data.name,
      amount: Number(data.amount),
      dueDate: data.dueDate,
      icon: resolveBillIconName(data.icon),
    }
    if (editingBillId) {
      updateBill(editingBillId, payload)
    } else {
      addBill(payload)
    }
    reset()
    setEditingBillId(null)
    setOpen(false)
  })

  return (
    <div>
      <PageHeader
        title="Bills & Reminders"
        description="Track upcoming payments in ₹"
        actions={
          <Button type="button" onClick={openCreate}>
            <Plus className="h-4 w-4" /> Add Bill
          </Button>
        }
      />
      <div className="grid gap-4 md:grid-cols-2">
        {bills.map((bill) => {
          const days = differenceInDays(parseISO(bill.dueDate), new Date())
          const Icon = getBillIcon(bill.icon)
          return (
            <Card key={bill.id} className="glass-card">
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="rounded-xl bg-primary/10 p-3">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-base">{bill.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">Due {formatDate(bill.dueDate)}</p>
                </div>
                <Badge variant={days <= 3 ? 'destructive' : 'secondary'}>
                  {Math.max(days, 0)}d left
                </Badge>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => openEdit(bill)}
                  title="Edit bill reminder"
                >
                  <Pencil className="h-4 w-4 text-primary" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => sensitive.deleteBill(bill.name, () => removeBill(bill.id))}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{formatCurrency(bill.amount)}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingBillId ? 'Edit Bill Reminder' : 'New Bill Reminder'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Name</Label>
              <Input {...register('name')} />
              <FormFieldError message={errors.name?.message} />
            </div>
            <div className="space-y-2">
              <Label>Amount (₹)</Label>
              <Input type="number" {...register('amount')} />
              <FormFieldError message={errors.amount?.message} />
            </div>
            <div className="space-y-2">
              <Label>Due Date</Label>
              <Controller
                control={control}
                name="dueDate"
                render={({ field }) => (
                  <DatePicker value={field.value} onChange={field.onChange} inDialog />
                )}
              />
              <FormFieldError message={errors.dueDate?.message} />
            </div>
            <div className="space-y-2">
              <Label>Icon</Label>
              <Controller
                control={control}
                name="icon"
                render={({ field }) => (
                  <IconPicker
                    value={field.value}
                    onChange={field.onChange}
                    icons={BILL_ICON_OPTIONS}
                    defaultIcon={DEFAULT_BILL_ICON}
                    suggestedLabel="Suggested for bills"
                    searchPlaceholder="Search Lucide icons (e.g. wifi, car, home)…"
                  />
                )}
              />
              <FormFieldError message={errors.icon?.message} />
            </div>
            <Button type="submit" className="w-full">
              {editingBillId ? 'Update Bill' : 'Save Bill'}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
