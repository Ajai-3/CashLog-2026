export const TransactionType = {
  Income: 'income',
  Expense: 'expense',
} as const

export type TransactionTypeValue = (typeof TransactionType)[keyof typeof TransactionType]
