import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Plus, Trash2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Pagination } from '@/components/ui/pagination'
import { DatePicker } from '@/components/shared/DatePicker'
import { PageHeader } from '@/components/shared/PageHeader'
import { useFinance } from '@/features/finance/hooks/useFinance'
import { usePagination } from '@/components/shared/hooks/usePagination'
import { useSensitiveDelete } from '@/hooks/useSensitiveDelete'
import { formatCurrency, formatDate } from '@/lib/utils'

const schema = z.object({
  title: z.string().min(2),
  categoryId: z.string().min(1),
  amount: z.string().refine((v) => Number(v) > 0),
  type: z.enum(['income', 'expense']),
  frequency: z.enum(['weekly', 'monthly', 'yearly']),
  nextDate: z.string().min(1),
})

export function RecurringPage() {
  const { recurring, categories, addRecurring, deleteRecurring: removeRecurring, toggleRecurring } =
    useFinance()
  const sensitive = useSensitiveDelete()
  const [open, setOpen] = useState(false)
  const { page, setPage, totalPages, paginatedItems, rowOffset, totalItems } = usePagination(recurring)
  const { register, handleSubmit, control, reset } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      title: '',
      categoryId: '',
      amount: '',
      type: 'expense' as const,
      frequency: 'monthly' as const,
      nextDate: new Date().toISOString().split('T')[0],
    },
  })

  const onSubmit = handleSubmit((data) => {
    addRecurring({
      title: data.title,
      categoryId: data.categoryId,
      amount: Number(data.amount),
      type: data.type,
      frequency: data.frequency,
      nextDate: data.nextDate,
      enabled: true,
    })
    reset()
    setOpen(false)
  })

  return (
    <div>
      <PageHeader
        title="Recurring Transactions"
        description="Auto-repeat salary, rent, subscriptions"
        actions={
          <Button type="button" onClick={() => setOpen(true)}>
            <Plus className="h-4 w-4" /> Add Recurring
          </Button>
        }
      />
      <Card className="glass-card">
        <CardContent className="p-4 pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">No</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Frequency</TableHead>
                <TableHead>Next</TableHead>
                <TableHead>Active</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedItems.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="py-12 text-center text-muted-foreground">
                    No recurring items yet.
                  </TableCell>
                </TableRow>
              ) : (
                paginatedItems.map((r, idx) => {
                  const cat = categories.find((c) => c.id === r.categoryId)
                  return (
                    <TableRow key={r.id}>
                      <TableCell className="text-muted-foreground tabular-nums">
                        {rowOffset + idx + 1}
                      </TableCell>
                      <TableCell className="font-medium">{r.title}</TableCell>
                      <TableCell>{cat?.name}</TableCell>
                      <TableCell
                        className={r.type === 'income' ? 'text-primary' : 'text-destructive'}
                      >
                        {formatCurrency(r.amount)}
                      </TableCell>
                      <TableCell className="capitalize">{r.frequency}</TableCell>
                      <TableCell>{formatDate(r.nextDate)}</TableCell>
                      <TableCell>
                        <Switch checked={r.enabled} onCheckedChange={() => toggleRecurring(r.id)} />
                      </TableCell>
                      <TableCell>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => sensitive.deleteRecurring(r.title, () => removeRecurring(r.id))}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
          <Pagination
            page={page}
            totalPages={totalPages}
            totalItems={totalItems}
            onPageChange={setPage}
            className="mt-4"
          />
        </CardContent>
      </Card>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Recurring</DialogTitle>
          </DialogHeader>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input {...register('title')} />
            </div>
            <div className="space-y-2">
              <Label>Amount (₹)</Label>
              <Input type="number" {...register('amount')} />
            </div>
            <div className="space-y-2">
              <Label>Type</Label>
              <Controller
                control={control}
                name="type"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="income">Income</SelectItem>
                      <SelectItem value="expense">Expense</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
            <div className="space-y-2">
              <Label>Category</Label>
              <Controller
                control={control}
                name="categoryId"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((c) => (
                        <SelectItem key={c.id} value={c.id}>
                          {c.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
            <div className="space-y-2">
              <Label>Frequency</Label>
              <Controller
                control={control}
                name="frequency"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="yearly">Yearly</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
            <div className="space-y-2">
              <Label>Next Date</Label>
              <Controller
                control={control}
                name="nextDate"
                render={({ field }) => (
                  <DatePicker value={field.value} onChange={field.onChange} inDialog />
                )}
              />
            </div>
            <Button type="submit" className="w-full">
              Save
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
