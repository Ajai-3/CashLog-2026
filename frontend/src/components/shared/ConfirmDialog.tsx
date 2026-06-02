import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { buttonVariants } from '@/components/ui/button'
import { clearPendingConfirmHandler, runPendingConfirmHandler } from '@/lib/confirmBridge'
import { cn } from '@/lib/utils'
import { closeConfirm } from '@/store/slices/uiSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'

export function ConfirmDialog() {
  const dispatch = useAppDispatch()
  const { confirmOpen, confirmOptions } = useAppSelector((s) => s.ui)

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      clearPendingConfirmHandler()
      dispatch(closeConfirm())
    }
  }

  const isDestructive = confirmOptions?.variant === 'destructive'

  return (
    <AlertDialog open={confirmOpen} onOpenChange={handleOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{confirmOptions?.title ?? 'Confirm'}</AlertDialogTitle>
          <AlertDialogDescription>{confirmOptions?.description ?? ''}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel type="button">{confirmOptions?.cancelLabel ?? 'Cancel'}</AlertDialogCancel>
          <AlertDialogAction
            type="button"
            className={cn(isDestructive && buttonVariants({ variant: 'destructive' }))}
            onClick={(e) => {
              e.preventDefault()
              runPendingConfirmHandler()
              dispatch(closeConfirm())
            }}
          >
            {confirmOptions?.confirmLabel ?? 'Confirm'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
