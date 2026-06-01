let pendingHandler: (() => void) | null = null

export function setPendingConfirmHandler(handler: () => void) {
  pendingHandler = handler
}

export function runPendingConfirmHandler() {
  pendingHandler?.()
  pendingHandler = null
}

export function clearPendingConfirmHandler() {
  pendingHandler = null
}
