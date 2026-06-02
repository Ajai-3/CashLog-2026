import { useCallback, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { differenceInDays, parseISO } from 'date-fns'
import { APP_PATHS } from '@/constants/app-routes'
import { useFinance } from '@/features/finance/hooks/useFinance'
import { setSearchQuery } from '@/store/slices/uiSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'

export interface SearchResult {
  id: string
  title: string
  subtitle: string
  type: 'page' | 'transaction' | 'bill' | 'goal'
  href: string
}

const PAGES: SearchResult[] = [
  { id: 'p-dashboard', title: 'Dashboard', subtitle: 'Overview', type: 'page', href: APP_PATHS.Dashboard },
  { id: 'p-income', title: 'Income', subtitle: 'Transactions', type: 'page', href: APP_PATHS.TransactionsIncome },
  { id: 'p-expenses', title: 'Expenses', subtitle: 'Transactions', type: 'page', href: APP_PATHS.TransactionsExpenses },
  { id: 'p-all-tx', title: 'All Transactions', subtitle: 'Ledger', type: 'page', href: APP_PATHS.Transactions },
  { id: 'p-budgets', title: 'Budgets', subtitle: 'Limits', type: 'page', href: APP_PATHS.Budgets },
  { id: 'p-goals', title: 'Goals', subtitle: 'Savings', type: 'page', href: APP_PATHS.Goals },
  { id: 'p-loans', title: 'Loans', subtitle: 'EMI tracker', type: 'page', href: APP_PATHS.Loans },
  { id: 'p-bills', title: 'Bills', subtitle: 'Reminders', type: 'page', href: APP_PATHS.Bills },
  { id: 'p-export', title: 'Export', subtitle: 'Reports', type: 'page', href: APP_PATHS.Export },
]

export function useSearch() {
  const dispatch = useAppDispatch()
  const query = useAppSelector((s) => s.ui.searchQuery)
  const navigate = useNavigate()
  const { transactions, categories, bills, goals, getCategoryById } = useFinance()

  const setQuery = useCallback(
    (value: string) => {
      dispatch(setSearchQuery(value))
    },
    [dispatch]
  )

  const clear = useCallback(() => {
    dispatch(setSearchQuery(''))
  }, [dispatch])

  const results = useMemo((): SearchResult[] => {
    const q = query.trim().toLowerCase()
    if (!q) return []

    const list: SearchResult[] = PAGES.filter(
      (p) => p.title.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q)
    )

    transactions.slice(0, 8).forEach((t) => {
      const cat = getCategoryById(t.categoryId)?.name ?? t.categoryId
      if (
        t.description.toLowerCase().includes(q) ||
        cat.toLowerCase().includes(q) ||
        t.type.includes(q)
      ) {
        list.push({
          id: `tx-${t.id}`,
          title: t.description,
          subtitle: `${cat} · ${t.type}`,
          type: 'transaction',
          href: APP_PATHS.Transactions,
        })
      }
    })

    bills.forEach((b) => {
      if (b.name.toLowerCase().includes(q)) {
        const days = differenceInDays(parseISO(b.dueDate), new Date())
        list.push({
          id: `bill-${b.id}`,
          title: b.name,
          subtitle: `Due in ${days} days`,
          type: 'bill',
          href: APP_PATHS.Bills,
        })
      }
    })

    goals.forEach((g) => {
      if (g.title.toLowerCase().includes(q)) {
        list.push({
          id: `goal-${g.id}`,
          title: g.title,
          subtitle: 'Savings goal',
          type: 'goal',
          href: APP_PATHS.Goals,
        })
      }
    })

    categories
      .filter((c) => c.name.toLowerCase().includes(q))
      .slice(0, 4)
      .forEach((c) => {
        list.push({
          id: `cat-${c.id}`,
          title: c.name,
          subtitle: `${c.type} category`,
          type: 'page',
          href: APP_PATHS.Categories,
        })
      })

    return list.slice(0, 12)
  }, [query, transactions, bills, goals, categories, getCategoryById])

  const goTo = useCallback(
    (result: SearchResult) => {
      navigate(result.href)
      clear()
    },
    [navigate, clear]
  )

  return { query, setQuery, results, goTo, clear }
}
