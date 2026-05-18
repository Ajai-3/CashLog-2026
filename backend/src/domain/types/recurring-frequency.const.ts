export const RecurringFrequency = {
  Weekly: 'weekly',
  Monthly: 'monthly',
  Yearly: 'yearly',
} as const

export type RecurringFrequencyValue = (typeof RecurringFrequency)[keyof typeof RecurringFrequency]
