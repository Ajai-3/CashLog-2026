import { useCallback, useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import {
  useAuthMe,
  useLoginMutation,
  useRegisterMutation,
  useUpdateEmailMutation,
  useUpdateNameMutation,
  useUpdatePasswordMutation,
  useDeleteAccountMutation,
} from '@/features/auth/hooks/useAuthApi'
import { clearAuthStorage, getToken, setStoredUser, setToken } from '@/lib/api/token'
import { clearAuth, setAuthLoading, setUser } from '@/store/slices/authSlice'
import { clearFinance } from '@/store/slices/financeSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { selectAuthLoading, selectAuthUser, selectIsAuthenticated } from '@/store/slices/authSlice'
import type { User } from '@/types'

export function useAuth() {
  const dispatch = useAppDispatch()
  const queryClient = useQueryClient()
  const user = useAppSelector(selectAuthUser)
  const isAuthenticated = useAppSelector(selectIsAuthenticated)
  const isLoading = useAppSelector(selectAuthLoading)
  const hasToken = !!getToken()

  const meQuery = useAuthMe(hasToken)
  const loginMutation = useLoginMutation()
  const registerMutation = useRegisterMutation()
  const updateNameMutation = useUpdateNameMutation()
  const updateEmailMutation = useUpdateEmailMutation()
  const updatePasswordMutation = useUpdatePasswordMutation()
  const deleteAccountMutation = useDeleteAccountMutation()

  useEffect(() => {
    dispatch(setAuthLoading(hasToken && meQuery.isLoading))
  }, [dispatch, hasToken, meQuery.isLoading])

  useEffect(() => {
    if (meQuery.data) {
      dispatch(setUser(meQuery.data))
      setStoredUser(meQuery.data)
    }
  }, [dispatch, meQuery.data])

  useEffect(() => {
    if (meQuery.isError && hasToken) {
      clearAuthStorage()
      dispatch(clearAuth())
      dispatch(clearFinance())
    }
  }, [dispatch, meQuery.isError, hasToken])

  const persistSession = useCallback(
    (payload: { user: User; token: string }) => {
      setToken(payload.token)
      setStoredUser(payload.user)
      dispatch(setUser(payload.user))
    },
    [dispatch]
  )

  const login = useCallback(
    async (email: string, password: string) => {
      try {
        const data = await loginMutation.mutateAsync({ email, password })
        persistSession(data)
        toast.success('Welcome back')
        return true
      } catch {
        return false
      }
    },
    [loginMutation, persistSession]
  )

  const signup = useCallback(
    async (name: string, email: string, password: string) => {
      try {
        const data = await registerMutation.mutateAsync({ name, email, password })
        persistSession(data)
        toast.success('Account created')
        return true
      } catch {
        return false
      }
    },
    [registerMutation, persistSession]
  )

  const logout = useCallback(() => {
    clearAuthStorage()
    dispatch(clearAuth())
    dispatch(clearFinance())
    queryClient.clear()
    toast.success('Signed out')
  }, [dispatch, queryClient])

  const updateEmail = useCallback(
    (newEmail: string) => {
      updateEmailMutation.mutate(newEmail, {
        onSuccess: (u) => {
          dispatch(setUser(u))
          setStoredUser(u)
          toast.success('Email updated')
        },
      })
    },
    [dispatch, updateEmailMutation]
  )

  const updatePassword = useCallback(
    async (currentPassword: string, newPassword: string) => {
      try {
        await updatePasswordMutation.mutateAsync({ currentPassword, newPassword })
        toast.success('Password updated')
        return true
      } catch {
        return false
      }
    },
    [updatePasswordMutation]
  )

  const updateName = useCallback(
    (name: string) => {
      updateNameMutation.mutate(name, {
        onSuccess: (u) => {
          dispatch(setUser(u))
          setStoredUser(u)
          toast.success('Name updated')
        },
      })
    },
    [dispatch, updateNameMutation]
  )

  const deleteAccount = useCallback(
    async (password: string) => {
      try {
        await deleteAccountMutation.mutateAsync(password)
        clearAuthStorage()
        dispatch(clearAuth())
        dispatch(clearFinance())
        queryClient.clear()
        return true
      } catch {
        return false
      }
    },
    [deleteAccountMutation, dispatch, queryClient]
  )

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    signup,
    logout,
    updateEmail,
    updatePassword,
    updateName,
    deleteAccount,
  }
}
