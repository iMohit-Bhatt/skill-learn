/**
 * Auth Service Tests
 */

import { authService } from '@/lib/api/services/auth.service'
import apiClient, { tokenManager } from '@/lib/api/client'
import { STORAGE_KEYS } from '@/config/api.config'

// Mock the API client
jest.mock('@/lib/api/client', () => ({
  __esModule: true,
  default: {
    post: jest.fn(),
    get: jest.fn(),
  },
  apiClient: {
    post: jest.fn(),
    get: jest.fn(),
  },
  tokenManager: {
    setTokens: jest.fn(),
    clearTokens: jest.fn(),
    isAuthenticated: jest.fn(),
    getAccessToken: jest.fn(),
  },
}))

describe('authService', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('login', () => {
    it('should call API, store tokens, and return response', async () => {
      const loginData = {
        email: 'test@example.com',
        password: 'password123',
        user_type: 'student' as const,
      }

      const mockResponse = {
        access_token: 'access-token',
        refresh_token: 'refresh-token',
        token_type: 'bearer',
        user: {
          id: 1,
          name: 'Test User',
          email: 'test@example.com',
          user_type: 'student',
          avatar: null,
        },
      }

      ;(apiClient.post as jest.Mock).mockResolvedValueOnce(mockResponse)

      const result = await authService.login(loginData)

      expect(apiClient.post).toHaveBeenCalledWith(
        '/api/auth/login',
        loginData,
        { skipAuth: true }
      )
      expect(tokenManager.setTokens).toHaveBeenCalledWith(
        'access-token',
        'refresh-token'
      )
      expect(localStorage.setItem).toHaveBeenCalledWith(
        STORAGE_KEYS.USER,
        JSON.stringify(mockResponse.user)
      )
      expect(result).toEqual(mockResponse)
    })
  })

  describe('register', () => {
    it('should call API, store tokens, and return response', async () => {
      const registerData = {
        name: 'New User',
        email: 'new@example.com',
        password: 'password123',
        user_type: 'student' as const,
      }

      const mockResponse = {
        access_token: 'access-token',
        refresh_token: 'refresh-token',
        token_type: 'bearer',
        user: {
          id: 2,
          name: 'New User',
          email: 'new@example.com',
          user_type: 'student',
          avatar: null,
        },
      }

      ;(apiClient.post as jest.Mock).mockResolvedValueOnce(mockResponse)

      const result = await authService.register(registerData)

      expect(apiClient.post).toHaveBeenCalledWith(
        '/api/auth/register',
        registerData,
        { skipAuth: true }
      )
      expect(tokenManager.setTokens).toHaveBeenCalledWith(
        'access-token',
        'refresh-token'
      )
      expect(result).toEqual(mockResponse)
    })
  })

  describe('logout', () => {
    it('should call API and clear tokens', async () => {
      const mockResponse = { message: 'Logged out successfully' }
      ;(apiClient.post as jest.Mock).mockResolvedValueOnce(mockResponse)

      const result = await authService.logout()

      expect(apiClient.post).toHaveBeenCalledWith('/api/auth/logout')
      expect(tokenManager.clearTokens).toHaveBeenCalled()
      expect(result).toEqual(mockResponse)
    })

    it('should clear tokens even on API error', async () => {
      ;(apiClient.post as jest.Mock).mockRejectedValueOnce(new Error('API Error'))

      await expect(authService.logout()).rejects.toThrow('API Error')
      expect(tokenManager.clearTokens).toHaveBeenCalled()
    })
  })

  describe('getMe', () => {
    it('should call API and return user data', async () => {
      const mockUser = {
        id: 1,
        name: 'Test User',
        email: 'test@example.com',
        user_type: 'student',
        avatar: null,
      }

      ;(apiClient.get as jest.Mock).mockResolvedValueOnce(mockUser)

      const result = await authService.getMe()

      expect(apiClient.get).toHaveBeenCalledWith('/api/auth/me')
      expect(result).toEqual(mockUser)
    })
  })

  describe('forgotPassword', () => {
    it('should call API with email', async () => {
      const mockResponse = { message: 'Password reset email sent' }
      ;(apiClient.post as jest.Mock).mockResolvedValueOnce(mockResponse)

      const result = await authService.forgotPassword({ email: 'test@example.com' })

      expect(apiClient.post).toHaveBeenCalledWith(
        '/api/auth/forgot-password',
        { email: 'test@example.com' },
        { skipAuth: true }
      )
      expect(result).toEqual(mockResponse)
    })
  })

  describe('isAuthenticated', () => {
    it('should return token manager authentication status', () => {
      ;(tokenManager.isAuthenticated as jest.Mock).mockReturnValue(true)
      expect(authService.isAuthenticated()).toBe(true)

      ;(tokenManager.isAuthenticated as jest.Mock).mockReturnValue(false)
      expect(authService.isAuthenticated()).toBe(false)
    })
  })

  describe('getStoredUser', () => {
    it('should return parsed user from localStorage', () => {
      const mockUser = {
        id: 1,
        name: 'Test User',
        email: 'test@example.com',
        user_type: 'student',
        avatar: null,
      }

      ;(localStorage.getItem as jest.Mock).mockReturnValue(JSON.stringify(mockUser))

      const result = authService.getStoredUser()

      expect(localStorage.getItem).toHaveBeenCalledWith(STORAGE_KEYS.USER)
      expect(result).toEqual(mockUser)
    })

    it('should return null when no user is stored', () => {
      ;(localStorage.getItem as jest.Mock).mockReturnValue(null)

      const result = authService.getStoredUser()

      expect(result).toBeNull()
    })

    it('should return null on parse error', () => {
      ;(localStorage.getItem as jest.Mock).mockReturnValue('invalid-json')

      const result = authService.getStoredUser()

      expect(result).toBeNull()
    })
  })
})
