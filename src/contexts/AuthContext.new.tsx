'use client'

/**
 * AuthContext with API Integration
 * Replaces mock authentication with real API calls
 */

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react'
import { authService } from '@/lib/api'
import { tokenManager } from '@/lib/api/client'
import { UserBrief, LoginRequest, RegisterRequest } from '@/types/api.types'

interface AuthContextType {
  user: UserBrief | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string, userType: 'student' | 'instructor') => Promise<void>
  logout: () => Promise<void>
  register: (userData: { name: string; email: string; password: string; userType: 'student' | 'instructor' }) => Promise<void>
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserBrief | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const refreshUser = useCallback(async () => {
    if (!tokenManager.isAuthenticated()) {
      setUser(null)
      return
    }

    try {
      const userData = await authService.getMe()
      setUser(userData)
    } catch {
      tokenManager.clearTokens()
      setUser(null)
    }
  }, [])

  const login = async (email: string, password: string, userType: 'student' | 'instructor') => {
    setIsLoading(true)

    try {
      const loginData: LoginRequest = {
        email,
        password,
        user_type: userType,
      }

      const response = await authService.login(loginData)
      setUser(response.user)
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (userData: { name: string; email: string; password: string; userType: 'student' | 'instructor' }) => {
    setIsLoading(true)

    try {
      const registerData: RegisterRequest = {
        name: userData.name,
        email: userData.email,
        password: userData.password,
        user_type: userData.userType,
      }

      const response = await authService.register(registerData)
      setUser(response.user)
    } finally {
      setIsLoading(false)
    }
  }

  const logout = async () => {
    try {
      await authService.logout()
    } catch {
      // Ignore errors, still clear local state
    } finally {
      setUser(null)
    }
  }

  // Initialize auth state
  useEffect(() => {
    const initAuth = async () => {
      setIsLoading(true)

      // Try to get stored user first for immediate UI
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
          tokenManager.clearTokens()
          setUser(null)
        }
      }

      setIsLoading(false)
    }

    initAuth()
  }, [])

  // Listen for logout events (from 401 responses)
  useEffect(() => {
    const handleLogout = () => {
      setUser(null)
    }

    window.addEventListener('auth:logout', handleLogout)
    return () => {
      window.removeEventListener('auth:logout', handleLogout)
    }
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
        register,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
