import { z } from 'zod'
import { clampAmount } from '@/lib/currency'

const money = z
  .string()
  .min(1, 'Required')
  .refine((v) => {
    const n = Number(v)
    return Number.isFinite(n) && n >= 0 && n <= 1e12
  }, 'Invalid amount')

export const goalFormSchema = z.object({
  title: z.string().min(2, 'Title is required'),
  targetAmount: money.refine((v) => clampAmount(Number(v)) > 0, 'Target must be greater than 0'),
  currentAmount: money,
  targetDate: z.string().min(1, 'Target date is required'),
})

export type GoalFormValues = z.infer<typeof goalFormSchema>

export const goalDepositSchema = z.object({
  amount: money.refine((v) => clampAmount(Number(v)) > 0, 'Enter an amount greater than 0'),
})
