/**
 * Dashboard Service
 * Handles dashboard-related API calls
 */

import { API_ENDPOINTS } from '@/config/api.config'
import apiClient from '../client'
import {
  DashboardStats,
  EnrolledCoursesParams,
  EnrolledCoursesResponse,
  ActivityItem,
  RecommendationItem,
  LearningGoalResponse,
  UpdateLearningGoalRequest,
} from '@/types/api.types'

export const dashboardService = {
  /**
   * Get dashboard statistics
   */
  async getStats(): Promise<DashboardStats> {
    return apiClient.get<DashboardStats>(API_ENDPOINTS.DASHBOARD.STATS)
  },

  /**
   * Get enrolled courses with pagination
   */
  async getEnrolledCourses(params?: EnrolledCoursesParams): Promise<EnrolledCoursesResponse> {
    return apiClient.get<EnrolledCoursesResponse>(API_ENDPOINTS.DASHBOARD.ENROLLED_COURSES, {
      params: params as Record<string, string | number | boolean | undefined>,
    })
  },

  /**
   * Get recent activity
   */
  async getRecentActivity(): Promise<ActivityItem[]> {
    return apiClient.get<ActivityItem[]>(API_ENDPOINTS.DASHBOARD.RECENT_ACTIVITY)
  },

  /**
   * Get course recommendations
   */
  async getRecommendations(): Promise<RecommendationItem[]> {
    return apiClient.get<RecommendationItem[]>(API_ENDPOINTS.DASHBOARD.RECOMMENDATIONS)
  },

  /**
   * Get learning goals
   */
  async getLearningGoals(): Promise<LearningGoalResponse> {
    return apiClient.get<LearningGoalResponse>(API_ENDPOINTS.DASHBOARD.LEARNING_GOALS)
  },

  /**
   * Update learning goals
   */
  async updateLearningGoals(data: UpdateLearningGoalRequest): Promise<LearningGoalResponse> {
    return apiClient.put<LearningGoalResponse>(API_ENDPOINTS.DASHBOARD.LEARNING_GOALS, data)
  },
}

export default dashboardService
