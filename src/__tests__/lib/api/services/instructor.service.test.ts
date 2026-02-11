/**
 * Instructor Service Tests
 */

import { instructorService } from '@/lib/api/services/instructor.service'
import apiClient from '@/lib/api/client'
import { API_ENDPOINTS } from '@/config/api.config'

// Mock the API client
jest.mock('@/lib/api/client', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
  },
}))

describe('instructorService', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('getInstructors', () => {
    it('should call API with correct endpoint and params', async () => {
      const mockResponse = {
        items: [],
        total: 0,
        page: 1,
        limit: 12,
        pages: 0,
      }
      const params = { search: 'john', page: 1, limit: 12 }

      ;(apiClient.get as jest.Mock).mockResolvedValueOnce(mockResponse)

      const result = await instructorService.getInstructors(params)

      expect(apiClient.get).toHaveBeenCalledWith(
        API_ENDPOINTS.INSTRUCTORS.LIST,
        { params }
      )
      expect(result).toEqual(mockResponse)
    })

    it('should work without params', async () => {
      const mockResponse = { items: [], total: 0, page: 1, limit: 12, pages: 0 }
      ;(apiClient.get as jest.Mock).mockResolvedValueOnce(mockResponse)

      await instructorService.getInstructors()

      expect(apiClient.get).toHaveBeenCalledWith(
        API_ENDPOINTS.INSTRUCTORS.LIST,
        { params: undefined }
      )
    })
  })

  describe('getStats', () => {
    it('should call API with correct endpoint', async () => {
      const mockStats = {
        total_instructors: 50,
        total_students: 10000,
        total_courses: 200,
      }

      ;(apiClient.get as jest.Mock).mockResolvedValueOnce(mockStats)

      const result = await instructorService.getStats()

      expect(apiClient.get).toHaveBeenCalledWith(API_ENDPOINTS.INSTRUCTORS.STATS)
      expect(result).toEqual(mockStats)
    })
  })

  describe('getInstructor', () => {
    it('should call API with correct slug', async () => {
      const slug = 'john-doe'
      const mockInstructor = {
        id: 1,
        name: 'John Doe',
        slug,
        bio: 'Experienced instructor',
      }

      ;(apiClient.get as jest.Mock).mockResolvedValueOnce(mockInstructor)

      const result = await instructorService.getInstructor(slug)

      expect(apiClient.get).toHaveBeenCalledWith(
        API_ENDPOINTS.INSTRUCTORS.DETAIL(slug)
      )
      expect(result).toEqual(mockInstructor)
    })
  })

  describe('getInstructorCourses', () => {
    it('should call API with correct slug', async () => {
      const slug = 'john-doe'
      const mockCourses = [
        { id: 1, title: 'Course 1', slug: 'course-1' },
        { id: 2, title: 'Course 2', slug: 'course-2' },
      ]

      ;(apiClient.get as jest.Mock).mockResolvedValueOnce(mockCourses)

      const result = await instructorService.getInstructorCourses(slug)

      expect(apiClient.get).toHaveBeenCalledWith(
        API_ENDPOINTS.INSTRUCTORS.COURSES(slug)
      )
      expect(result).toEqual(mockCourses)
    })
  })

  describe('getInstructorLiveClasses', () => {
    it('should call API with correct slug', async () => {
      const slug = 'john-doe'
      const mockLiveClasses = [
        { id: 1, title: 'Live Class 1' },
      ]

      ;(apiClient.get as jest.Mock).mockResolvedValueOnce(mockLiveClasses)

      const result = await instructorService.getInstructorLiveClasses(slug)

      expect(apiClient.get).toHaveBeenCalledWith(
        API_ENDPOINTS.INSTRUCTORS.LIVE_CLASSES(slug)
      )
      expect(result).toEqual(mockLiveClasses)
    })
  })

  describe('getInstructorReviews', () => {
    it('should call API with correct slug', async () => {
      const slug = 'john-doe'
      const mockReviews = { items: [], total: 0 }

      ;(apiClient.get as jest.Mock).mockResolvedValueOnce(mockReviews)

      const result = await instructorService.getInstructorReviews(slug)

      expect(apiClient.get).toHaveBeenCalledWith(
        API_ENDPOINTS.INSTRUCTORS.REVIEWS(slug)
      )
      expect(result).toEqual(mockReviews)
    })
  })

  describe('toggleFollow', () => {
    it('should call API with correct slug', async () => {
      const slug = 'john-doe'
      const mockResponse = { status: 'followed', message: 'Now following' }

      ;(apiClient.post as jest.Mock).mockResolvedValueOnce(mockResponse)

      const result = await instructorService.toggleFollow(slug)

      expect(apiClient.post).toHaveBeenCalledWith(
        API_ENDPOINTS.INSTRUCTORS.FOLLOW(slug)
      )
      expect(result).toEqual(mockResponse)
    })
  })

  describe('sendMessage', () => {
    it('should call API with correct slug and data', async () => {
      const slug = 'john-doe'
      const messageData = { subject: 'Question', message: 'Hello!' }
      const mockResponse = { message: 'Message sent' }

      ;(apiClient.post as jest.Mock).mockResolvedValueOnce(mockResponse)

      const result = await instructorService.sendMessage(slug, messageData)

      expect(apiClient.post).toHaveBeenCalledWith(
        API_ENDPOINTS.INSTRUCTORS.MESSAGE(slug),
        messageData
      )
      expect(result).toEqual(mockResponse)
    })
  })
})
