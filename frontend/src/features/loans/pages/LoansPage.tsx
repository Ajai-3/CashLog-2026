import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Eye, IndianRupee, Pencil, Plus, Trash2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { DatePicker } from '@/components/shared/DatePicker'
import { PageHeader } from '@/components/shared/PageHeader'
import { FormFieldError } from '@/components/shared/FormFieldError'
import { useFinance } from '@/features/finance/hooks/useFinance'
import { useSensitiveDelete } from '@/hooks/useSensitiveDelete'
import { formatCurrency, formatCurrencyFull, formatDate } from '@/lib/utils'
import { loanFormSchema, type LoanFormValues } from '../validation/loan.schema'

export function LoansPage() {
  const {
    loans,
    addLoan,
    updateLoan,
    recordLoanPayment,
    deleteLoan: removeLoan,
    getLoanPayments,
    getEditLogs,
  } = useFinance()
  const sensitive = useSensitiveDelete()
  const [open, setOpen] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)
  const [viewId, setViewId] = useState<string | null>(null)
  const [payId, setPayId] = useState<string | null>(null)
  const [payAmount, setPayAmount] = useState('')
  const [payDate, setPayDate] = useState(new Date().toISOString().slice(0, 10))

  const { register, handleSubmit, control, reset, formState: { errors } } = useForm<LoanFormValues>({
    resolver: zodResolver(loanFormSchema),
    defaultValues: {
      name: '',
      loanAmount: '',
      remainingBalance: '',
      interestRate: '',
      monthlyPayment: '',
      payoffDate: '',
      paymentDueDay: '1',
      status: 'ongoing',
    },
  })

  const viewLoan = loans.find((l) => l.id === viewId)
  const payLoan = loans.find((l) => l.id === payId)

  const openCreate = () => {
    setEditId(null)
    reset()
    setOpen(true)
  }

  const openEdit = (loan: (typeof loans)[0]) => {
    setEditId(loan.id)
    reset({
      name: loan.name,
      loanAmount: String(loan.loanAmount),
      remainingBalance: String(loan.remainingBalance),
      interestRate: String(loan.interestRate),
      monthlyPayment: String(loan.monthlyPayment),
      payoffDate: loan.payoffDate,
      paymentDueDay: String(loan.paymentDueDay ?? 1),
      status: loan.status,
    })
    setOpen(true)
  }

  const onSubmit = handleSubmit((data) => {
    const payload = {
      name: data.name,
      loanAmount: Number(data.loanAmount),
      remainingBalance: Number(data.remainingBalance),
      interestRate: Number(data.interestRate),
      monthlyPayment: Number(data.monthlyPayment),
      payoffDate: data.payoffDate,
      paymentDueDay: Number(data.paymentDueDay),
      status: data.status,
    }
    if (editId) {
      updateLoan(editId, payload)
    } else {
      addLoan(payload)
    }
    reset()
    setOpen(false)
    setEditId(null)
  })

  const submitPayment = () => {
    if (!payId || !payLoan) return
    const amount = Number(payAmount)
    if (!Number.isFinite(amount) || amount <= 0) return
    recordLoanPayment(payId, { amount, paidAt: payDate })
    setPayId(null)
    setPayAmount('')
  }

  return (
    <div>
      <PageHeader
        title="Loan Tracker"
        description="Monitor EMIs and payoff in ₹"
        actions={
          <Button type="button" onClick={openCreate}>
            <Plus className="h-4 w-4" /> Add Loan
          </Button>
        }
      />
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-2">
        {loans.map((loan) => {
          const principal = loan.loanAmount - loan.remainingBalance
          const pieData = [
            { name: 'Paid', value: principal, color: '#22c55e' },
            { name: 'Remaining', value: loan.remainingBalance, color: '#ef4444' },
          ]
          const payments = getLoanPayments(loan.id)
          const trend = payments.slice(0, 6).reverse().map((p, i) => ({
            label: `#${i + 1}`,
            amount: p.amount,
          }))

          return (
            <Card key={loan.id} className="glass-card">
              <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-2">
                <CardTitle className="text-base sm:text-lg">{loan.name}</CardTitle>
                <div className="flex flex-wrap gap-1">
                  <Badge variant="outline">{loan.status}</Badge>
                  <Button type="button" variant="ghost" size="icon" onClick={() => setViewId(loan.id)}>
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button type="button" variant="ghost" size="icon" onClick={() => openEdit(loan)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => sensitive.deleteLoan(loan.name, () => removeLoan(loan.id))}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-muted-foreground">Principal</p>
                    <p className="truncate font-semibold">{formatCurrency(loan.loanAmount)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Remaining</p>
                    <p className="truncate font-semibold">{formatCurrency(loan.remainingBalance)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">EMI due day</p>
                    <p className="font-semibold">{loan.paymentDueDay ?? 1} of month</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">EMI</p>
                    <p className="truncate font-semibold">{formatCurrency(loan.monthlyPayment)}</p>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <ResponsiveContainer width="100%" height={140}>
                    <PieChart>
                      <Pie data={pieData} dataKey="value" innerRadius={40} outerRadius={65}>
                        {pieData.map((d) => (
                          <Cell key={d.name} fill={d.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v) => formatCurrencyFull(Number(v))} />
                    </PieChart>
                  </ResponsiveContainer>
                  <ResponsiveContainer width="100%" height={140}>
                    <LineChart data={trend.length ? trend : [{ label: '-', amount: 0 }]}>
                      <XAxis dataKey="label" hide />
                      <YAxis hide />
                      <Tooltip formatter={(v) => formatCurrency(Number(v))} />
                      <Line type="monotone" dataKey="amount" stroke="#22c55e" strokeWidth={2} dot />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <Button
                  type="button"
                  className="w-full"
                  variant="secondary"
                  onClick={() => {
                    setPayId(loan.id)
                    setPayAmount(String(loan.monthlyPayment))
                  }}
                >
                  <IndianRupee className="mr-2 h-4 w-4" /> Record payment
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editId ? 'Edit Loan' : 'Add Loan'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Name</Label>
              <Input {...register('name')} />
              <FormFieldError message={errors.name?.message} />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Loan (₹)</Label>
                <Input type="number" {...register('loanAmount')} />
                <FormFieldError message={errors.loanAmount?.message} />
              </div>
              <div className="space-y-2">
                <Label>Remaining (₹)</Label>
                <Input type="number" {...register('remainingBalance')} />
                <FormFieldError message={errors.remainingBalance?.message} />
              </div>
              <div className="space-y-2">
                <Label>Rate %</Label>
                <Input type="number" step="0.1" {...register('interestRate')} />
              </div>
              <div className="space-y-2">
                <Label>EMI (₹)</Label>
                <Input type="number" {...register('monthlyPayment')} />
              </div>
              <div className="space-y-2">
                <Label>Payment due day (1–28)</Label>
                <Input type="number" min={1} max={28} {...register('paymentDueDay')} />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Payoff Date</Label>
              <Controller
                control={control}
                name="payoffDate"
                render={({ field }) => (
                  <DatePicker value={field.value} onChange={field.onChange} inDialog />
                )}
              />
            </div>
            <Button type="submit" className="w-full">
              {editId ? 'Save changes' : 'Create loan'}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!payId} onOpenChange={() => setPayId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Record payment — {payLoan?.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Amount (₹)</Label>
              <Input type="number" value={payAmount} onChange={(e) => setPayAmount(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Paid on</Label>
              <DatePicker value={payDate} onChange={setPayDate} inDialog />
            </div>
            <Button type="button" className="w-full" onClick={submitPayment}>
              Confirm payment
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={!!viewId} onOpenChange={() => setViewId(null)}>
        <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{viewLoan?.name}</DialogTitle>
          </DialogHeader>
          {viewLoan && (
            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-2">
                <p>
                  <span className="text-muted-foreground">Loan: </span>
                  {formatCurrencyFull(viewLoan.loanAmount)}
                </p>
                <p>
                  <span className="text-muted-foreground">Remaining: </span>
                  {formatCurrencyFull(viewLoan.remainingBalance)}
                </p>
                <p>
                  <span className="text-muted-foreground">Due day: </span>
                  {viewLoan.paymentDueDay} each month
                </p>
                <p>
                  <span className="text-muted-foreground">Status: </span>
                  {viewLoan.status}
                </p>
              </div>
              <div>
                <h4 className="mb-2 font-medium">Payments</h4>
                {getLoanPayments(viewLoan.id).length === 0 ? (
                  <p className="text-muted-foreground">No payments recorded yet.</p>
                ) : (
                  <ul className="space-y-2">
                    {getLoanPayments(viewLoan.id).map((p) => (
                      <li key={p.id} className="flex justify-between rounded-md border px-3 py-2">
                        <span>{formatDate(p.paidAt)}</span>
                        <span className="font-medium">{formatCurrencyFull(p.amount)}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {getEditLogs('loan', viewLoan.id).length > 0 && (
                <div>
                  <h4 className="mb-2 font-medium">Edit history</h4>
                  <ul className="max-h-40 space-y-2 overflow-y-auto text-xs">
                    {getEditLogs('loan', viewLoan.id).map((log) => (
                      <li key={log.id} className="rounded-md border p-2">
                        <p className="text-muted-foreground">{formatDate(log.createdAt)}</p>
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
