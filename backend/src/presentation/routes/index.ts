import { Router } from 'express'
import {
  APP_ROUTES,
  AUTH_ROUTES,
  FINANCE_ROUTES,
  TRANSACTION_ROUTES,
  CATEGORY_ROUTES,
  RECURRING_ROUTES,
  BILL_ROUTES,
  GOAL_ROUTES,
  LOAN_ROUTES,
  BUDGET_ROUTES,
  NOTIFICATION_ROUTES,
} from '../../constants/routes.const.js'
import { authMiddleware } from '../middlewares/authMiddleware.js'
import { createAuthRoutes, createAuthProtectedRoutes } from './auth.routes.js'
import { createFinanceRoutes } from './finance.routes.js'
import { createTransactionRoutes } from './transaction.routes.js'
import { createCategoryRoutes } from './category.routes.js'
import { createRecurringRoutes } from './recurring.routes.js'
import { createBillRoutes } from './bill.routes.js'
import { createGoalRoutes } from './goal.routes.js'
import { createLoanRoutes } from './loan.routes.js'
import { createBudgetRoutes } from './budget.routes.js'
import { createNotificationRoutes } from './notification.routes.js'

export function createRoutes(): Router {
  const router = Router()

  router.use(AUTH_ROUTES.Base, createAuthRoutes())

  router.use(authMiddleware)

  router.use(AUTH_ROUTES.Base, createAuthProtectedRoutes())
  router.use(FINANCE_ROUTES.Base, createFinanceRoutes())
  router.use(TRANSACTION_ROUTES.Base, createTransactionRoutes())
  router.use(CATEGORY_ROUTES.Base, createCategoryRoutes())
  router.use(RECURRING_ROUTES.Base, createRecurringRoutes())
  router.use(BILL_ROUTES.Base, createBillRoutes())
  router.use(GOAL_ROUTES.Base, createGoalRoutes())
  router.use(LOAN_ROUTES.Base, createLoanRoutes())
  router.use(BUDGET_ROUTES.Base, createBudgetRoutes())
  router.use(NOTIFICATION_ROUTES.Base, createNotificationRoutes())

  return router
}

export { APP_ROUTES }
