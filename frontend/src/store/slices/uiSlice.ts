import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface ConfirmOptions {
  title: string
  description: string
  confirmLabel?: string
  cancelLabel?: string
  variant?: 'default' | 'destructive'
}

export interface UiState {
  searchQuery: string
  notificationReadIds: string[]
  confirmOpen: boolean
  confirmOptions: ConfirmOptions | null
}

const initialState: UiState = {
  searchQuery: '',
  notificationReadIds: (() => {
    try {
      const raw = localStorage.getItem('cashlog_notif_read')
      return raw ? (JSON.parse(raw) as string[]) : []
    } catch {
      return []
    }
  })(),
  confirmOpen: false,
  confirmOptions: null,
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload
    },
    markNotificationRead(state, action: PayloadAction<string>) {
      if (!state.notificationReadIds.includes(action.payload)) {
        state.notificationReadIds.push(action.payload)
        localStorage.setItem('cashlog_notif_read', JSON.stringify(state.notificationReadIds))
      }
    },
    markAllNotificationsRead(state, action: PayloadAction<string[]>) {
      const merged = new Set([...state.notificationReadIds, ...action.payload])
      state.notificationReadIds = Array.from(merged)
      localStorage.setItem('cashlog_notif_read', JSON.stringify(state.notificationReadIds))
    },
    openConfirm(state, action: PayloadAction<ConfirmOptions>) {
      state.confirmOpen = true
      state.confirmOptions = action.payload
    },
    closeConfirm(state) {
      state.confirmOpen = false
      state.confirmOptions = null
    },
  },
})

export const {
  setSearchQuery,
  markNotificationRead,
  markAllNotificationsRead,
  openConfirm,
  closeConfirm,
} = uiSlice.actions

export const selectSearchQuery = (state: { ui: UiState }) => state.ui.searchQuery
export const selectUi = (state: { ui: UiState }) => state.ui

export default uiSlice.reducer
