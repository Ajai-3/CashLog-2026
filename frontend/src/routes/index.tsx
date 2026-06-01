import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { SignupPage } from '@/features/auth/pages/SignupPage'
import { ForgotPasswordPage } from '@/features/auth/pages/ForgotPasswordPage'
import { DashboardPage } from '@/features/dashboard/pages/DashboardPage'
import { TransactionsPage } from '@/features/transactions/pages/TransactionsPage'
import { IncomePage } from '@/features/transactions/pages/IncomePage'
import { ExpensesPage } from '@/features/transactions/pages/ExpensesPage'
import { CategoriesPage } from '@/features/categories/pages/CategoriesPage'
import { ReportsPage } from '@/features/reports/pages/ReportsPage'
import { ChartsPage } from '@/features/charts/pages/ChartsPage'
import { RecurringPage } from '@/features/recurring/pages/RecurringPage'
import { BillsPage } from '@/features/bills/pages/BillsPage'
import { GoalsPage } from '@/features/goals/pages/GoalsPage'
import { SavingsTrackerPage } from '@/features/goals/pages/SavingsTrackerPage'
import { LoansPage } from '@/features/loans/pages/LoansPage'
import { BudgetsPage } from '@/features/budgets/pages/BudgetsPage'
import { ExportPage } from '@/features/export/pages/ExportPage'
import { SettingsPage } from '@/features/settings/pages/SettingsPage'
import { APP_PATHS, ROUTE_SEGMENTS } from '@/constants/app-routes'
import { AppLoader } from '@/components/shared/AppLoader'
import type { ReactNode } from 'react'

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth()
  if (isLoading) {
    return <AppLoader message="Loading your account…" />
  }
  if (!isAuthenticated) return <Navigate to={APP_PATHS.Login} replace />
  return children
}

function PublicRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth()
  if (isAuthenticated) return <Navigate to={APP_PATHS.Dashboard} replace />
  return children
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path={APP_PATHS.Login} element={<PublicRoute><LoginPage /></PublicRoute>} />
      <Route path={APP_PATHS.Signup} element={<PublicRoute><SignupPage /></PublicRoute>} />
      <Route path={APP_PATHS.ForgotPassword} element={<PublicRoute><ForgotPasswordPage /></PublicRoute>} />
      <Route
        path={APP_PATHS.Root}
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to={APP_PATHS.Dashboard} replace />} />
        <Route path={ROUTE_SEGMENTS.Dashboard} element={<DashboardPage />} />
        <Route path={ROUTE_SEGMENTS.Transactions} element={<TransactionsPage />} />
        <Route path={ROUTE_SEGMENTS.TransactionsIncome} element={<IncomePage />} />
        <Route path={ROUTE_SEGMENTS.TransactionsExpenses} element={<ExpensesPage />} />
        <Route path={ROUTE_SEGMENTS.Categories} element={<CategoriesPage />} />
        <Route path={ROUTE_SEGMENTS.Recurring} element={<RecurringPage />} />
        <Route path={ROUTE_SEGMENTS.Budgets} element={<BudgetsPage />} />
        <Route path={ROUTE_SEGMENTS.Goals} element={<GoalsPage />} />
        <Route path={ROUTE_SEGMENTS.SavingsTracker} element={<SavingsTrackerPage />} />
        <Route path={ROUTE_SEGMENTS.Loans} element={<LoansPage />} />
        <Route path={ROUTE_SEGMENTS.Bills} element={<BillsPage />} />
        <Route path={ROUTE_SEGMENTS.Reports} element={<ReportsPage />} />
        <Route path={ROUTE_SEGMENTS.Charts} element={<ChartsPage />} />
        <Route path={ROUTE_SEGMENTS.Export} element={<ExportPage />} />
        <Route path={ROUTE_SEGMENTS.Settings} element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to={APP_PATHS.Dashboard} replace />} />
    </Routes>
  )
}
