import { useConfirm } from '@/hooks/useConfirm'

export function useDeleteConfirm() {
  const { confirm } = useConfirm()

  return (label: string, onConfirm: () => void, description?: string) => {
    confirm({
      title: `Delete ${label}?`,
      description: description ?? 'This action cannot be undone. Your data will be removed from this device.',
      confirmLabel: 'Delete',
      cancelLabel: 'Cancel',
      variant: 'destructive',
      onConfirm,
    })
  }
}

export function useLogoutConfirm() {
  const { confirm } = useConfirm()

  return (onConfirm: () => void) => {
    confirm({
      title: 'Log out?',
      description: 'You will need to sign in again to access your CashLog account.',
      confirmLabel: 'Log out',
      cancelLabel: 'Stay signed in',
      variant: 'destructive',
      onConfirm,
    })
  }
}
