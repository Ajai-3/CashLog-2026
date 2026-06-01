import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { getStoredUser, getToken } from '@/lib/api/token'
import type { User } from '@/types'

export interface AuthState {
  user: User | null
  isLoading: boolean
}

const initialState: AuthState = {
  user: getStoredUser(),
  isLoading: !!getToken(),
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<User | null>) {
      state.user = action.payload
    },
    setAuthLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload
    },
    clearAuth(state) {
      state.user = null
      state.isLoading = false
    },
  },
})

export const { setUser, setAuthLoading, clearAuth } = authSlice.actions
export const selectAuthUser = (state: { auth: AuthState }) => state.auth.user
export const selectAuthLoading = (state: { auth: AuthState }) => state.auth.isLoading
export const selectIsAuthenticated = (state: { auth: AuthState }) =>
  !!state.auth.user && !!getToken()

export default authSlice.reducer
