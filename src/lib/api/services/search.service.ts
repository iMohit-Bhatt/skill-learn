/**
 * Search Service
 * Handles global search API calls
 */

import { API_ENDPOINTS } from '@/config/api.config'
import apiClient from '../client'
import { SearchParams, SearchResponse } from '@/types/api.types'

export const searchService = {
  /**
   * Global search across courses, instructors, and live classes
   */
  async search(params: SearchParams): Promise<SearchResponse> {
    return apiClient.get<SearchResponse>(API_ENDPOINTS.SEARCH, {
      params: params as Record<string, string | number | boolean | undefined>,
    })
  },
}

export default searchService
