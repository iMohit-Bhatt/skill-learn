/**
 * useAuth Hook
 * Hook for authentication state and actions
 */

import { useState, useEffect, useCallback } from 'react'
import { authService } from '@/lib/api'
import { tokenManager } from '@/lib/api/client'
import {
  LoginRequest,
  RegisterRequest,
  UserBrief,
  TokenResponse,
} from '@/types/api.types'
import { useMutation } from './useMutation'

export interface UseAuthResult {
  user: UserBrief | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (data: LoginRequest) => Promise<TokenResponse>
  register: (data: RegisterRequest) => Promise<TokenResponse>
  logout: () => Promise<void>
  refreshUser: () => Promise<void>
  loginMutation: ReturnType<typeof useMutation<TokenResponse, LoginRequest>>
  registerMutation: ReturnType<typeof useMutation<TokenResponse, RegisterRequest>>
  logoutMutation: ReturnType<typeof useMutation<{ message: string }, void>>
}

export function useAuth(): UseAuthResult {
  const [user, setUser] = useState<UserBrief | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const loginMutation = useMutation<TokenResponse, LoginRequest>(
    (data) => authService.login(data),
    {
      onSuccess: (response) => {
        setUser(response.user)
      },
    }
  )

  const registerMutation = useMutation<TokenResponse, RegisterRequest>(
    (data) => authService.register(data),
    {
      onSuccess: (response) => {
        setUser(response.user)
      },
    }
  )

  const logoutMutation = useMutation<{ message: string }, void>(
    async () => {
      const result = await authService.logout()
      return result
    },
    {
      onSuccess: () => {
        setUser(null)
      },
      onError: () => {
        // Clear user even on error
        setUser(null)
      },
    }
  )

  const login = useCallback(async (data: LoginRequest) => {
    return loginMutation.mutate(data)
  }, [loginMutation])

  const register = useCallback(async (data: RegisterRequest) => {
    return registerMutation.mutate(data)
  }, [registerMutation])

  const logout = useCallback(async () => {
    await logoutMutation.mutate(undefined)
  }, [logoutMutation])

  const refreshUser = useCallback(async () => {
    if (!tokenManager.isAuthenticated()) {
      setUser(null)
      return
    }

    try {
      const userData = await authService.getMe()
      setUser(userData)
    } catch {
      setUser(null)
    }
  }, [])

  // Initialize auth state
  useEffect(() => {
    const initAuth = async () => {
      setIsLoading(true)

      // Try to get stored user first
      const storedUser = authService.getStoredUser()
      if (storedUser) {
        setUser(storedUser)
      }

      // Validate token with server
      if (tokenManager.isAuthenticated()) {
        try {
          const userData = await authService.getMe()
          setUser(userData)
        } catch {
          // Token invalid, clear everything
          tokenManager.clearTokens()
          setUser(null)
        }
      }

      setIsLoading(false)
    }

    initAuth()
  }, [])

  // Listen for logout events
  useEffect(() => {
    const handleLogout = () => {
      setUser(null)
    }

    window.addEventListener('auth:logout', handleLogout)
    return () => {
      window.removeEventListener('auth:logout', handleLogout)
    }
  }, [])

  return {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
    refreshUser,
    loginMutation,
    registerMutation,
    logoutMutation,
  }
}

export default useAuth
