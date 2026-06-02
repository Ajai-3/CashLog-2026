import { useQuery } from '@tanstack/react-query'
import { financeApi } from '@/api/services/financeApi'
import { queryKeys } from '@/api/queryKeys'
import { getToken } from '@/lib/api/token'

export function useFinanceWorkspace(enabled = true) {
  return useQuery({
    queryKey: queryKeys.finance.workspace,
    queryFn: () => financeApi.getWorkspace(),
    enabled: enabled && !!getToken(),
    staleTime: 30_000,
  })
}
