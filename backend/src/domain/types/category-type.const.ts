export const CategoryType = {
  Income: 'income',
  Expense: 'expense',
} as const

export type CategoryTypeValue = (typeof CategoryType)[keyof typeof CategoryType]
