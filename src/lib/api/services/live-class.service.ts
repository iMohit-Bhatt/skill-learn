/**
 * Live Class Service
 * Handles live class-related API calls
 */

import { API_ENDPOINTS } from '@/config/api.config'
import apiClient from '../client'
import {
  LiveClassListParams,
  LiveClassListResponse,
  LiveClassDetail,
  MessageResponse,
} from '@/types/api.types'

export const liveClassService = {
  /**
   * Get paginated list of live classes
   */
  async getLiveClasses(params?: LiveClassListParams): Promise<LiveClassListResponse> {
    return apiClient.get<LiveClassListResponse>(API_ENDPOINTS.LIVE_CLASSES.LIST, {
      params: params as Record<string, string | number | boolean | undefined>,
    })
  },

  /**
   * Get live class details by slug
   */
  async getLiveClass(slug: string): Promise<LiveClassDetail> {
    return apiClient.get<LiveClassDetail>(API_ENDPOINTS.LIVE_CLASSES.DETAIL(slug))
  },

  /**
   * Register for a live class
   */
  async registerForClass(slug: string): Promise<MessageResponse> {
    return apiClient.post<MessageResponse>(API_ENDPOINTS.LIVE_CLASSES.REGISTER(slug))
  },
}

export default liveClassService
