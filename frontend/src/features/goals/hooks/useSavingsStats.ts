import { useMemo } from 'react'
import type { SavingsGoal } from '@/types'

export function useSavingsStats(goals: SavingsGoal[]) {
  return useMemo(() => {
    const totalSaved = goals.reduce((s, g) => s + g.currentAmount, 0)
    const totalTargets = goals.reduce((s, g) => s + g.targetAmount, 0)
    const completed = goals.filter((g) => g.currentAmount >= g.targetAmount).length
    const avgProgress =
      goals.length > 0
        ? Math.round(
            goals.reduce((s, g) => s + (g.currentAmount / g.targetAmount) * 100, 0) / goals.length
          )
        : 0

    return { totalSaved, totalTargets, completed, avgProgress, goalCount: goals.length }
  }, [goals])
}
