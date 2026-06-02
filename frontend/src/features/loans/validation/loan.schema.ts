import { z } from 'zod'
import { clampAmount } from '@/lib/currency'

const moneyField = z
  .string()
  .min(1, 'Required')
  .refine((v) => {
    const n = Number(v)
    return Number.isFinite(n) && n >= 0 && n <= 1e12
  }, 'Enter a valid amount (max ₹1,00,00,00,00,00,000)')

export const loanFormSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  loanAmount: moneyField.refine((v) => clampAmount(Number(v)) > 0, 'Loan amount must be greater than 0'),
  remainingBalance: moneyField,
  interestRate: moneyField,
  monthlyPayment: moneyField.refine((v) => clampAmount(Number(v)) > 0, 'EMI must be greater than 0'),
  payoffDate: z.string().min(1, 'Payoff date is required'),
  paymentDueDay: z
    .string()
    .refine((v) => {
      const d = Number(v)
      return Number.isInteger(d) && d >= 1 && d <= 28
    }, 'Due day must be between 1 and 28'),
  status: z.enum(['ongoing', 'paid']),
})

export type LoanFormValues = z.infer<typeof loanFormSchema>
