import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { DatePicker } from '@/components/shared/DatePicker'
import { useFinance } from '@/features/finance/hooks/useFinance'
import type { TransactionType } from '@/types'
import { Plus } from 'lucide-react'
import { useState } from 'react'

const schema = z.object({
  date: z.string().min(1, 'Date is required'),
  amount: z.string().min(1, 'Amount is required').refine((v) => Number(v) > 0, 'Enter a valid amount'),
  categoryId: z.string().min(1, 'Select a category'),
  description: z.string().min(1, 'Description is required'),
  account: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

const defaultValues: FormValues = {
  date: new Date().toISOString().split('T')[0],
  amount: '',
  categoryId: '',
  description: '',
  account: 'HDFC Savings',
}

interface TransactionFormDialogProps {
  type: TransactionType
  triggerLabel?: string
}

export function TransactionFormDialog({ type, triggerLabel }: TransactionFormDialogProps) {
  const [open, setOpen] = useState(false)
  const { categories, addTransaction } = useFinance()
  const filtered = categories.filter((c) => c.type === type)

  const { register, handleSubmit, control, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues,
  })

  const onSubmit = (data: FormValues) => {
    addTransaction({
      date: data.date,
      amount: Number(data.amount),
      categoryId: data.categoryId,
      description: data.description,
      type,
      account: data.account,
    })
    reset(defaultValues)
    setOpen(false)
  }

  const isIncome = type === 'income'

  return (
    <>
      <Button type="button" variant={isIncome ? 'success' : 'destructive'} onClick={() => { reset(defaultValues); setOpen(true) }}>
        <Plus className="h-4 w-4" />
        {triggerLabel ?? (isIncome ? 'Add Income' : 'Add Expense')}
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{isIncome ? 'Add Income' : 'Add Expense'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label>Date</Label>
              <Controller
                control={control}
                name="date"
                render={({ field }) => (
                  <DatePicker value={field.value} onChange={field.onChange} inDialog />
                )}
              />
              {errors.date && <p className="text-xs text-destructive">{errors.date.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor={`amount-${type}`}>Amount (₹)</Label>
              <Input id={`amount-${type}`} type="number" step="1" min="1" placeholder="0" {...register('amount')} />
              {errors.amount && <p className="text-xs text-destructive">{errors.amount.message}</p>}
            </div>
            <div className="space-y-2">
              <Label>Category</Label>
              <Controller control={control} name="categoryId" render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                  <SelectContent>
                    {filtered.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              )} />
              {errors.categoryId && <p className="text-xs text-destructive">{errors.categoryId.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor={`desc-${type}`}>Description</Label>
              <Textarea id={`desc-${type}`} {...register('description')} />
              {errors.description && <p className="text-xs text-destructive">{errors.description.message}</p>}
            </div>
            <div className="space-y-2">
              <Label>Account</Label>
              <Controller control={control} name="account" render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="HDFC Savings">HDFC Savings</SelectItem>
                    <SelectItem value="ICICI Credit">ICICI Credit</SelectItem>
                    <SelectItem value="SBI Current">SBI Current</SelectItem>
                  </SelectContent>
                </Select>
              )} />
            </div>
            <Button type="submit" className="w-full" variant={isIncome ? 'success' : 'destructive'}>Save</Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
