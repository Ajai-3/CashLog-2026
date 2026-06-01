import { Outlet, useLocation } from 'react-router-dom'
import { APP_PATHS } from '@/constants/app-routes'
import { PageSkeleton } from '@/components/shared/PageSkeleton'
import { useAppSelector } from '@/store/hooks'
import { selectFinance } from '@/store/slices/financeSlice'
import { AppSidebar } from './AppSidebar'
import { AppHeader } from './AppHeader'
import { MobileNav } from './MobileNav'

const titles: Record<string, string> = {
  [APP_PATHS.Dashboard]: 'Dashboard',
  [APP_PATHS.Transactions]: 'All Transactions',
  [APP_PATHS.TransactionsIncome]: 'Income',
  [APP_PATHS.TransactionsExpenses]: 'Expenses',
  [APP_PATHS.Categories]: 'Categories',
  [APP_PATHS.Recurring]: 'Recurring Transactions',
  [APP_PATHS.Budgets]: 'Budgets & Alerts',
  [APP_PATHS.Goals]: 'Savings Goals',
  [APP_PATHS.SavingsTracker]: 'Savings Tracker',
  [APP_PATHS.Loans]: 'Loan Tracker',
  [APP_PATHS.Bills]: 'Bills & Reminders',
  [APP_PATHS.Reports]: 'Monthly Reports',
  [APP_PATHS.Charts]: 'Charts & Analytics',
  [APP_PATHS.Export]: 'Export Reports',
  [APP_PATHS.Settings]: 'Settings',
}

export function AppLayout() {
  const { pathname } = useLocation()
  const { isLoading } = useAppSelector(selectFinance)
  const title = titles[pathname] ?? 'CashLog'

  return (
    <div className="flex min-h-screen flex-col overflow-hidden bg-background md:flex-row md:h-screen">
      <AppSidebar />
      <MobileNav />
      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader title={title} />
        <main className="custom-scrollbar flex-1 overflow-y-auto overflow-x-hidden">
          <div className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
            {isLoading ? <PageSkeleton /> : <Outlet />}
          </div>
        </main>
      </div>
    </div>
  )
}
