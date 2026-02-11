/**
 * Instructor Service
 * Handles instructor-related API calls
 */

import { API_ENDPOINTS } from '@/config/api.config'
import apiClient from '../client'
import {
  InstructorListParams,
  InstructorListResponse,
  InstructorDetail,
  InstructorStatsResponse,
  CourseListItem,
  LiveClassListItem,
  SendMessageRequest,
  MessageResponse,
  ToggleResponse,
} from '@/types/api.types'

export const instructorService = {
  /**
   * Get paginated list of instructors
   */
  async getInstructors(params?: InstructorListParams): Promise<InstructorListResponse> {
    return apiClient.get<InstructorListResponse>(API_ENDPOINTS.INSTRUCTORS.LIST, {
      params: params as Record<string, string | number | boolean | undefined>,
    })
  },

  /**
   * Get instructor statistics
   */
  async getStats(): Promise<InstructorStatsResponse> {
    return apiClient.get<InstructorStatsResponse>(API_ENDPOINTS.INSTRUCTORS.STATS)
  },

  /**
   * Get instructor details by slug
   */
  async getInstructor(slug: string): Promise<InstructorDetail> {
    return apiClient.get<InstructorDetail>(API_ENDPOINTS.INSTRUCTORS.DETAIL(slug))
  },

  /**
   * Get instructor's courses
   */
  async getInstructorCourses(slug: string): Promise<CourseListItem[]> {
    return apiClient.get<CourseListItem[]>(API_ENDPOINTS.INSTRUCTORS.COURSES(slug))
  },

  /**
   * Get instructor's live classes
   */
  async getInstructorLiveClasses(slug: string): Promise<LiveClassListItem[]> {
    return apiClient.get<LiveClassListItem[]>(API_ENDPOINTS.INSTRUCTORS.LIVE_CLASSES(slug))
  },

  /**
   * Get instructor's reviews
   */
  async getInstructorReviews(slug: string): Promise<unknown> {
    return apiClient.get(API_ENDPOINTS.INSTRUCTORS.REVIEWS(slug))
  },

  /**
   * Toggle follow instructor
   */
  async toggleFollow(slug: string): Promise<ToggleResponse> {
    return apiClient.post<ToggleResponse>(API_ENDPOINTS.INSTRUCTORS.FOLLOW(slug))
  },

  /**
   * Send message to instructor
   */
  async sendMessage(slug: string, data: SendMessageRequest): Promise<MessageResponse> {
    return apiClient.post<MessageResponse>(API_ENDPOINTS.INSTRUCTORS.MESSAGE(slug), data)
  },
}

export default instructorService
