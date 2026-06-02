import { useFinance } from '@/features/finance/hooks/useFinance'

export function useDashboardStats() {
  const { summary } = useFinance()
  return { summary }
}
