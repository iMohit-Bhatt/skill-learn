/**
 * Stats Service
 * Handles platform statistics and testimonials API calls
 */

import { API_ENDPOINTS } from '@/config/api.config'
import apiClient from '../client'
import { PlatformStats, TestimonialResponse } from '@/types/api.types'

export const statsService = {
  /**
   * Get platform-wide statistics
   */
  async getPlatformStats(): Promise<PlatformStats> {
    return apiClient.get<PlatformStats>(API_ENDPOINTS.STATS, { skipAuth: true })
  },

  /**
   * Get testimonials
   */
  async getTestimonials(): Promise<TestimonialResponse[]> {
    return apiClient.get<TestimonialResponse[]>(API_ENDPOINTS.TESTIMONIALS, { skipAuth: true })
  },
}

export default statsService
