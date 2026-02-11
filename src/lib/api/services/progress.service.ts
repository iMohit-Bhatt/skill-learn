/**
 * Progress Service
 * Handles course progress-related API calls
 */

import { API_ENDPOINTS } from '@/config/api.config'
import apiClient from '../client'
import {
  ProgressResponse,
  UpdateLessonRequest,
  UpdateTimeRequest,
} from '@/types/api.types'

export const progressService = {
  /**
   * Get progress for a specific course
   */
  async getProgress(courseId: number): Promise<ProgressResponse> {
    return apiClient.get<ProgressResponse>(API_ENDPOINTS.PROGRESS.GET(courseId))
  },

  /**
   * Update lesson completion status
   */
  async updateLesson(
    courseId: number,
    lessonId: string,
    data: UpdateLessonRequest = { completed: true }
  ): Promise<ProgressResponse> {
    return apiClient.put<ProgressResponse>(
      API_ENDPOINTS.PROGRESS.UPDATE_LESSON(courseId, lessonId),
      data
    )
  },

  /**
   * Update time spent on a course
   */
  async updateTime(courseId: number, data: UpdateTimeRequest): Promise<ProgressResponse> {
    return apiClient.put<ProgressResponse>(API_ENDPOINTS.PROGRESS.UPDATE_TIME(courseId), data)
  },
}

export default progressService
