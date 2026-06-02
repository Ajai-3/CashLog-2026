import { useCallback } from 'react'
import { setPendingConfirmHandler } from '@/lib/confirmBridge'
import { openConfirm, type ConfirmOptions } from '@/store/slices/uiSlice'
import { useAppDispatch } from '@/store/hooks'

export type { ConfirmOptions }

export function useConfirm() {
  const dispatch = useAppDispatch()

  const confirm = useCallback(
    (options: ConfirmOptions & { onConfirm: () => void }) => {
      const { onConfirm, ...rest } = options
      setPendingConfirmHandler(onConfirm)
      dispatch(openConfirm(rest))
    },
    [dispatch]
  )

  return { confirm }
}
