import { useDeleteConfirm } from '@/hooks/useDeleteConfirm'

export function useSensitiveDelete() {
  const confirmDelete = useDeleteConfirm()

  return {
    deleteCategory: (name: string, onConfirm: () => void) =>
      confirmDelete(
        `category "${name}"`,
        onConfirm,
        'Transactions using this category will keep the old label until you edit them.'
      ),
    deleteBudget: (name: string, onConfirm: () => void) =>
      confirmDelete(
        `${name} budget`,
        onConfirm,
        'The spending limit for this category will be removed. Expense history stays intact.'
      ),
    deleteGoal: (title: string, onConfirm: () => void) =>
      confirmDelete(
        `goal "${title}"`,
        onConfirm,
        'All progress toward this savings goal will be lost.'
      ),
    deleteLoan: (name: string, onConfirm: () => void) =>
      confirmDelete(
        `loan "${name}"`,
        onConfirm,
        'Loan tracking data will be permanently removed from this device.'
      ),
    deleteBill: (name: string, onConfirm: () => void) =>
      confirmDelete(`bill "${name}"`, onConfirm),
    deleteRecurring: (title: string, onConfirm: () => void) =>
      confirmDelete(`recurring "${title}"`, onConfirm),
    deleteTransaction: (desc: string, onConfirm: () => void) =>
      confirmDelete(`transaction "${desc}"`, onConfirm),
  }
}
