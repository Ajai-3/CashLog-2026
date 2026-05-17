export const APP_ROUTES = {
  ApiPrefix: '/api',
  Health: '/health',
} as const

export const ROUTE_PARAMS = {
  Id: ':id',
} as const

export const AUTH_ROUTES = {
  Base: '/auth',
  Register: '/register',
  Login: '/login',
  Me: '/me',
  ProfileName: '/profile/name',
  ProfileEmail: '/profile/email',
  ProfilePassword: '/profile/password',
  DeleteAccount: '/account',
} as const

export const FINANCE_ROUTES = {
  Base: '/finance',
  Workspace: '/workspace',
} as const

export const TRANSACTION_ROUTES = {
  Base: '/transactions',
  Root: '/',
  ById: `/${ROUTE_PARAMS.Id}`,
} as const

export const CATEGORY_ROUTES = {
  Base: '/categories',
  Root: '/',
  ById: `/${ROUTE_PARAMS.Id}`,
} as const

export const RECURRING_ROUTES = {
  Base: '/recurring',
  Root: '/',
  ById: `/${ROUTE_PARAMS.Id}`,
  Toggle: `/${ROUTE_PARAMS.Id}/toggle`,
} as const

export const BILL_ROUTES = {
  Base: '/bills',
  Root: '/',
  ById: `/${ROUTE_PARAMS.Id}`,
  Update: `/${ROUTE_PARAMS.Id}`,
} as const

export const GOAL_ROUTES = {
  Base: '/goals',
  Root: '/',
  ById: `/${ROUTE_PARAMS.Id}`,
  Amount: `/${ROUTE_PARAMS.Id}/amount`,
  Update: `/${ROUTE_PARAMS.Id}`,
} as const

export const LOAN_ROUTES = {
  Base: '/loans',
  Root: '/',
  ById: `/${ROUTE_PARAMS.Id}`,
  Payment: `/${ROUTE_PARAMS.Id}/payments`,
} as const

export const NOTIFICATION_ROUTES = {
  Base: '/notifications',
  Root: '/',
  ById: `/${ROUTE_PARAMS.Id}`,
} as const

export const BUDGET_ROUTES = {
  Base: '/budgets',
  Root: '/',
  ById: `/${ROUTE_PARAMS.Id}`,
} as const
