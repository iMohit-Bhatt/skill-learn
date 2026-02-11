/**
 * Dashboard Service Tests
 */

import { dashboardService } from '@/lib/api/services/dashboard.service'
import apiClient from '@/lib/api/client'
import { API_ENDPOINTS } from '@/config/api.config'

// Mock the API client
jest.mock('@/lib/api/client', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    put: jest.fn(),
  },
}))

describe('dashboardService', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('getStats', () => {
    it('should call API with correct endpoint', async () => {
      const mockStats = {
        enrolled_courses: 5,
        completed_courses: 2,
        in_progress_courses: 3,
        certificates_earned: 2,
        total_learning_hours: 50,
        current_streak: 7,
      }

      ;(apiClient.get as jest.Mock).mockResolvedValueOnce(mockStats)

      const result = await dashboardService.getStats()

      expect(apiClient.get).toHaveBeenCalledWith(API_ENDPOINTS.DASHBOARD.STATS)
      expect(result).toEqual(mockStats)
    })
  })

  describe('getEnrolledCourses', () => {
    it('should call API with correct endpoint and params', async () => {
      const mockResponse = {
        items: [],
        total: 0,
        page: 1,
        limit: 10,
        pages: 0,
      }
      const params = { page: 1, limit: 10, status: 'in_progress' }

      ;(apiClient.get as jest.Mock).mockResolvedValueOnce(mockResponse)

      const result = await dashboardService.getEnrolledCourses(params)

      expect(apiClient.get).toHaveBeenCalledWith(
        API_ENDPOINTS.DASHBOARD.ENROLLED_COURSES,
        { params }
      )
      expect(result).toEqual(mockResponse)
    })

    it('should work without params', async () => {
      const mockResponse = { items: [], total: 0, page: 1, limit: 10, pages: 0 }
      ;(apiClient.get as jest.Mock).mockResolvedValueOnce(mockResponse)

      await dashboardService.getEnrolledCourses()

      expect(apiClient.get).toHaveBeenCalledWith(
        API_ENDPOINTS.DASHBOARD.ENROLLED_COURSES,
        { params: undefined }
      )
    })
  })

  describe('getRecentActivity', () => {
    it('should call API with correct endpoint', async () => {
      const mockActivity = [
        { id: 1, type: 'lesson_completed', description: 'Completed lesson 1' },
      ]

      ;(apiClient.get as jest.Mock).mockResolvedValueOnce(mockActivity)

      const result = await dashboardService.getRecentActivity()

      expect(apiClient.get).toHaveBeenCalledWith(API_ENDPOINTS.DASHBOARD.RECENT_ACTIVITY)
      expect(result).toEqual(mockActivity)
    })
  })

  describe('getRecommendations', () => {
    it('should call API with correct endpoint', async () => {
      const mockRecommendations = [
        { id: 1, title: 'Recommended Course', slug: 'recommended-course' },
      ]

      ;(apiClient.get as jest.Mock).mockResolvedValueOnce(mockRecommendations)

      const result = await dashboardService.getRecommendations()

      expect(apiClient.get).toHaveBeenCalledWith(API_ENDPOINTS.DASHBOARD.RECOMMENDATIONS)
      expect(result).toEqual(mockRecommendations)
    })
  })

  describe('getLearningGoals', () => {
    it('should call API with correct endpoint', async () => {
      const mockGoals = {
        daily_goal_minutes: 30,
        weekly_goal_hours: 5,
        goals: [],
      }

      ;(apiClient.get as jest.Mock).mockResolvedValueOnce(mockGoals)

      const result = await dashboardService.getLearningGoals()

      expect(apiClient.get).toHaveBeenCalledWith(API_ENDPOINTS.DASHBOARD.LEARNING_GOALS)
      expect(result).toEqual(mockGoals)
    })
  })

  describe('updateLearningGoals', () => {
    it('should call API with correct endpoint and data', async () => {
      const updateData = { daily_goal_minutes: 45 }
      const mockResponse = {
        daily_goal_minutes: 45,
        weekly_goal_hours: 5,
        goals: [],
      }

      ;(apiClient.put as jest.Mock).mockResolvedValueOnce(mockResponse)

      const result = await dashboardService.updateLearningGoals(updateData)

      expect(apiClient.put).toHaveBeenCalledWith(
        API_ENDPOINTS.DASHBOARD.LEARNING_GOALS,
        updateData
      )
      expect(result).toEqual(mockResponse)
    })
  })
})
