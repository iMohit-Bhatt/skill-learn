/**
 * Auth Service
 * Handles authentication-related API calls
 */

import { API_ENDPOINTS, STORAGE_KEYS } from '@/config/api.config'
import apiClient, { tokenManager } from '../client'
import {
  LoginRequest,
  RegisterRequest,
  ForgotPasswordRequest,
  OAuthRequest,
  TokenResponse,
  UserBrief,
  MessageResponse,
} from '@/types/api.types'

export const authService = {
  /**
   * Login with email and password
   */
  async login(data: LoginRequest): Promise<TokenResponse> {
    const response = await apiClient.post<TokenResponse>(
      API_ENDPOINTS.AUTH.LOGIN,
      data,
      { skipAuth: true }
    )

    // Store tokens
    tokenManager.setTokens(response.access_token, response.refresh_token)

    // Store user
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(response.user))
    }

    return response
  },

  /**
   * Register a new user
   */
  async register(data: RegisterRequest): Promise<TokenResponse> {
    const response = await apiClient.post<TokenResponse>(
      API_ENDPOINTS.AUTH.REGISTER,
      data,
      { skipAuth: true }
    )

    // Store tokens
    tokenManager.setTokens(response.access_token, response.refresh_token)

    // Store user
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(response.user))
    }

    return response
  },

  /**
   * Logout and clear tokens
   */
  async logout(): Promise<MessageResponse> {
    try {
      const response = await apiClient.post<MessageResponse>(API_ENDPOINTS.AUTH.LOGOUT)
      return response
    } finally {
      tokenManager.clearTokens()
    }
  },

  /**
   * Get current authenticated user
   */
  async getMe(): Promise<UserBrief> {
    return apiClient.get<UserBrief>(API_ENDPOINTS.AUTH.ME)
  },

  /**
   * Request password reset
   */
  async forgotPassword(data: ForgotPasswordRequest): Promise<MessageResponse> {
    return apiClient.post<MessageResponse>(
      API_ENDPOINTS.AUTH.FORGOT_PASSWORD,
      data,
      { skipAuth: true }
    )
  },

  /**
   * Google OAuth login
   */
  async googleAuth(data: OAuthRequest): Promise<MessageResponse> {
    return apiClient.post<MessageResponse>(
      API_ENDPOINTS.AUTH.GOOGLE,
      data,
      { skipAuth: true }
    )
  },

  /**
   * Facebook OAuth login
   */
  async facebookAuth(data: OAuthRequest): Promise<MessageResponse> {
    return apiClient.post<MessageResponse>(
      API_ENDPOINTS.AUTH.FACEBOOK,
      data,
      { skipAuth: true }
    )
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return tokenManager.isAuthenticated()
  },

  /**
   * Get stored user from localStorage
   */
  getStoredUser(): UserBrief | null {
    if (typeof window === 'undefined') return null
    const userStr = localStorage.getItem(STORAGE_KEYS.USER)
    if (!userStr) return null
    try {
      return JSON.parse(userStr) as UserBrief
    } catch {
      return null
    }
  },
}

export default authService
