/**
 * User Service
 * Handles user profile-related API calls
 */

import { API_ENDPOINTS } from '@/config/api.config'
import apiClient from '../client'
import {
  UserProfile,
  UpdateProfileRequest,
  ChangePasswordRequest,
  MessageResponse,
  WishlistCourseResponse,
} from '@/types/api.types'

export const userService = {
  /**
   * Get user profile
   */
  async getProfile(): Promise<UserProfile> {
    return apiClient.get<UserProfile>(API_ENDPOINTS.USER.PROFILE)
  },

  /**
   * Update user profile
   */
  async updateProfile(data: UpdateProfileRequest): Promise<UserProfile> {
    return apiClient.put<UserProfile>(API_ENDPOINTS.USER.PROFILE, data)
  },

  /**
   * Change password
   */
  async changePassword(data: ChangePasswordRequest): Promise<MessageResponse> {
    return apiClient.put<MessageResponse>(API_ENDPOINTS.USER.PASSWORD, data)
  },

  /**
   * Get user's wishlist
   */
  async getWishlist(): Promise<WishlistCourseResponse[]> {
    return apiClient.get<WishlistCourseResponse[]>(API_ENDPOINTS.USER.WISHLIST)
  },
}

export default userService
