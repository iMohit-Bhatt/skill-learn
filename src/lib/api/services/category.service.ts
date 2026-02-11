/**
 * Category Service
 * Handles category-related API calls
 */

import { API_ENDPOINTS } from '@/config/api.config'
import apiClient from '../client'
import { CategoryResponse } from '@/types/api.types'

export const categoryService = {
  /**
   * Get all categories
   */
  async getCategories(): Promise<CategoryResponse[]> {
    return apiClient.get<CategoryResponse[]>(API_ENDPOINTS.CATEGORIES.LIST)
  },
}

export default categoryService
