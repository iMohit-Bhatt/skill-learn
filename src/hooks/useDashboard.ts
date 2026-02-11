/**
 * useDashboard Hooks
 * Hooks for dashboard-related data fetching
 */

import { dashboardService } from '@/lib/api'
import {
  DashboardStats,
  EnrolledCoursesParams,
  EnrolledCoursesResponse,
  ActivityItem,
  RecommendationItem,
  LearningGoalResponse,
  UpdateLearningGoalRequest,
} from '@/types/api.types'
import { useApi } from './useApi'
import { useMutation } from './useMutation'

/**
 * Hook for fetching dashboard stats
 */
export function useDashboardStats() {
  return useApi<DashboardStats>(
    () => dashboardService.getStats(),
  )
}

/**
 * Hook for fetching enrolled courses
 */
export function useEnrolledCourses(params?: EnrolledCoursesParams) {
  return useApi<EnrolledCoursesResponse>(
    () => dashboardService.getEnrolledCourses(params),
  )
}

/**
 * Hook for fetching recent activity
 */
export function useRecentActivity() {
  return useApi<ActivityItem[]>(
    () => dashboardService.getRecentActivity(),
  )
}

/**
 * Hook for fetching recommendations
 */
export function useRecommendations() {
  return useApi<RecommendationItem[]>(
    () => dashboardService.getRecommendations(),
  )
}

/**
 * Hook for fetching learning goals
 */
export function useLearningGoals() {
  return useApi<LearningGoalResponse>(
    () => dashboardService.getLearningGoals(),
  )
}

/**
 * Hook for updating learning goals
 */
export function useUpdateLearningGoals() {
  return useMutation<LearningGoalResponse, UpdateLearningGoalRequest>(
    (data) => dashboardService.updateLearningGoals(data)
  )
}
