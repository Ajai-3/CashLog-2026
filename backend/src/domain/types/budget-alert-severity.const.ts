export const BudgetAlertSeverity = {
  Warning: 'warning',
  Danger: 'danger',
} as const

export type BudgetAlertSeverityValue =
  (typeof BudgetAlertSeverity)[keyof typeof BudgetAlertSeverity]
