/** Nested route segments (used under AppLayout `/`) */
export const ROUTE_SEGMENTS = {
  Dashboard: 'dashboard',
  Transactions: 'transactions',
  TransactionsIncome: 'transactions/income',
  TransactionsExpenses: 'transactions/expenses',
  Categories: 'categories',
  Recurring: 'recurring',
  Budgets: 'budgets',
  Goals: 'goals',
  SavingsTracker: 'savings-tracker',
  Loans: 'loans',
  Bills: 'bills',
  Reports: 'reports',
  Charts: 'charts',
  Export: 'export',
  Settings: 'settings',
} as const

/** Absolute app paths for links, redirects, and navigation */
export const APP_PATHS = {
  Root: '/',
  Login: '/login',
  Signup: '/signup',
  ForgotPassword: '/forgot-password',
  Dashboard: '/dashboard',
  Transactions: '/transactions',
  TransactionsIncome: '/transactions/income',
  TransactionsExpenses: '/transactions/expenses',
  Categories: '/categories',
  Recurring: '/recurring',
  Budgets: '/budgets',
  Goals: '/goals',
  SavingsTracker: '/savings-tracker',
  Loans: '/loans',
  Bills: '/bills',
  Reports: '/reports',
  Charts: '/charts',
  Export: '/export',
  Settings: '/settings',
} as const

export type AppPath = (typeof APP_PATHS)[keyof typeof APP_PATHS]
