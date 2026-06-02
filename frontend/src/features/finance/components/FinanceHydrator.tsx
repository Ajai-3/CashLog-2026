import { useEffect } from 'react'
import { useFinanceWorkspace } from '@/features/finance/hooks/useFinanceWorkspace'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { setFinanceLoading, setWorkspace } from '@/store/slices/financeSlice'
import { useAppDispatch } from '@/store/hooks'

export function FinanceHydrator() {
  const dispatch = useAppDispatch()
  const { isAuthenticated } = useAuth()
  const { data, isLoading, isFetching } = useFinanceWorkspace(isAuthenticated)

  useEffect(() => {
    dispatch(setFinanceLoading(isLoading || isFetching))
  }, [dispatch, isLoading, isFetching])

  useEffect(() => {
    if (data) {
      dispatch(
        setWorkspace({
          categories: data.categories,
          transactions: data.transactions,
          recurring: data.recurring,
          bills: data.bills,
          goals: data.goals,
          loans: data.loans,
          loanPayments: data.loanPayments,
          editLogs: data.editLogs,
          notifications: data.notifications,
          budgetLimits: data.budgetLimits,
          budgets: data.analytics.budgets,
          budgetAlerts: data.analytics.budgetAlerts,
          summary: data.analytics.summary,
          chartData: data.analytics.chartData,
          expenseBreakdown: data.analytics.expenseBreakdown,
          incomeBreakdown: data.analytics.incomeBreakdown,
        })
      )
    }
  }, [data, dispatch])

  return null
}
