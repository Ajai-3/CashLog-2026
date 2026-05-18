export const LoanStatus = {
  Ongoing: 'ongoing',
  Paid: 'paid',
} as const

export type LoanStatusValue = (typeof LoanStatus)[keyof typeof LoanStatus]
