import { useCallback, useMemo } from 'react'
import { differenceInDays, parseISO } from 'date-fns'
import { APP_PATHS } from '@/constants/app-routes'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { financeApi } from '@/api/services/financeApi'
import { queryKeys } from '@/api/queryKeys'
import { useFinance } from '@/features/finance/hooks/useFinance'
import { useConfirm } from '@/hooks/useConfirm'
import { markAllNotificationsRead, markNotificationRead } from '@/store/slices/uiSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'

export type NotificationType = 'alert' | 'bill' | 'budget' | 'info'

export interface DisplayNotification {
  id: string
  title: string
  message: string
  type: NotificationType
  time: string
  read: boolean
  href?: string
  fromDb: boolean
}

export function useNotifications() {
  const dispatch = useAppDispatch()
  const { confirm } = useConfirm()
  const readIds = useAppSelector((s) => s.ui.notificationReadIds)
  const { budgetAlerts, bills, notifications: dbNotifications } = useFinance()
  const queryClient = useQueryClient()

  const deleteMutation = useMutation({
    mutationFn: (id: string) => financeApi.deleteNotification(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.finance.workspace }),
  })

  const notifications = useMemo((): DisplayNotification[] => {
    const list: DisplayNotification[] = []

    dbNotifications.forEach((n) => {
      list.push({
        id: n.id,
        title: n.title,
        message: n.message,
        type: (n.severity === 'danger' ? 'alert' : 'info') as NotificationType,
        time: n.createdAt ? new Date(n.createdAt).toLocaleDateString('en-IN') : 'Recent',
        read: n.read || readIds.includes(n.id),
        fromDb: true,
      })
    })

    budgetAlerts.forEach((a) => {
      const id = `budget-${a.id}`
      list.push({
        id,
        title: a.severity === 'danger' ? 'Budget exceeded' : 'Budget warning',
        message: a.message,
        type: 'budget',
        time: 'Just now',
        read: readIds.includes(id),
        href: APP_PATHS.Budgets,
        fromDb: false,
      })
    })

    bills.forEach((b) => {
      const days = differenceInDays(parseISO(b.dueDate), new Date())
      if (days <= 14) {
        const id = `bill-${b.id}`
        list.push({
          id,
          title: b.name,
          message: `Due in ${Math.max(days, 0)} days · ₹${b.amount.toLocaleString('en-IN')}`,
          type: 'bill',
          time: days <= 3 ? 'Urgent' : 'Upcoming',
          read: readIds.includes(id),
          href: APP_PATHS.Bills,
          fromDb: false,
        })
      }
    })

    return list
  }, [dbNotifications, budgetAlerts, bills, readIds])

  const unreadCount = notifications.filter((n) => !n.read).length

  const markAsRead = useCallback(
    (id: string) => {
      dispatch(markNotificationRead(id))
    },
    [dispatch]
  )

  const markAllRead = useCallback(() => {
    dispatch(markAllNotificationsRead(notifications.map((n) => n.id)))
  }, [dispatch, notifications])

  const deleteNotification = useCallback(
    (id: string, title: string, fromDb: boolean) => {
      confirm({
        title: 'Delete notification?',
        description: `Remove "${title}" permanently?`,
        confirmLabel: 'Delete',
        variant: 'destructive',
        onConfirm: () => {
          dispatch(markNotificationRead(id))
          if (fromDb) {
            deleteMutation.mutate(id)
          }
        },
      })
    },
    [confirm, dispatch, deleteMutation]
  )

  const clearAll = useCallback(() => {
    confirm({
      title: 'Clear all notifications?',
      description: 'Stored notifications will be deleted from your account.',
      confirmLabel: 'Clear all',
      variant: 'destructive',
      onConfirm: () => {
        dbNotifications.forEach((n) => deleteMutation.mutate(n.id))
        dispatch(markAllNotificationsRead(notifications.map((n) => n.id)))
      },
    })
  }, [confirm, dbNotifications, deleteMutation, dispatch, notifications])

  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllRead,
    deleteNotification,
    clearAll,
  }
}
