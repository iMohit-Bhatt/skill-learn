/**
 * Course Service Tests
 */

import { courseService } from '@/lib/api/services/course.service'
import apiClient from '@/lib/api/client'
import { API_ENDPOINTS } from '@/config/api.config'

// Mock the API client
jest.mock('@/lib/api/client', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
  },
  apiClient: {
    get: jest.fn(),
    post: jest.fn(),
  },
}))

describe('courseService', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('getCourses', () => {
    it('should call API with correct endpoint and params', async () => {
      const mockResponse = {
        items: [],
        total: 0,
        page: 1,
        limit: 12,
        pages: 0,
      }

      ;(apiClient.get as jest.Mock).mockResolvedValueOnce(mockResponse)

      const params = {
        search: 'react',
        category: 'web-development',
        level: 'Beginner',
        page: 1,
        limit: 12,
      }

      const result = await courseService.getCourses(params)

      expect(apiClient.get).toHaveBeenCalledWith(
        API_ENDPOINTS.COURSES.LIST,
        { params }
      )
      expect(result).toEqual(mockResponse)
    })

    it('should work without params', async () => {
      const mockResponse = { items: [], total: 0, page: 1, limit: 12, pages: 0 }
      ;(apiClient.get as jest.Mock).mockResolvedValueOnce(mockResponse)

      await courseService.getCourses()

      expect(apiClient.get).toHaveBeenCalledWith(
        API_ENDPOINTS.COURSES.LIST,
        { params: undefined }
      )
    })
  })

  describe('getFeaturedCourses', () => {
    it('should call API with correct endpoint', async () => {
      const mockCourses = [
        { id: 1, title: 'Course 1', slug: 'course-1' },
        { id: 2, title: 'Course 2', slug: 'course-2' },
      ]

      ;(apiClient.get as jest.Mock).mockResolvedValueOnce(mockCourses)

      const result = await courseService.getFeaturedCourses()

      expect(apiClient.get).toHaveBeenCalledWith(API_ENDPOINTS.COURSES.FEATURED)
      expect(result).toEqual(mockCourses)
    })
  })

  describe('getCourse', () => {
    it('should call API with correct slug', async () => {
      const slug = 'react-fundamentals'
      const mockCourse = {
        id: 1,
        title: 'React Fundamentals',
        slug,
        description: 'Learn React',
      }

      ;(apiClient.get as jest.Mock).mockResolvedValueOnce(mockCourse)

      const result = await courseService.getCourse(slug)

      expect(apiClient.get).toHaveBeenCalledWith(
        API_ENDPOINTS.COURSES.DETAIL(slug)
      )
      expect(result).toEqual(mockCourse)
    })
  })

  describe('getRelatedCourses', () => {
    it('should call API with correct slug', async () => {
      const slug = 'react-fundamentals'
      const mockCourses = [
        { id: 2, title: 'Advanced React', slug: 'advanced-react' },
      ]

      ;(apiClient.get as jest.Mock).mockResolvedValueOnce(mockCourses)

      const result = await courseService.getRelatedCourses(slug)

      expect(apiClient.get).toHaveBeenCalledWith(
        API_ENDPOINTS.COURSES.RELATED(slug)
      )
      expect(result).toEqual(mockCourses)
    })
  })

  describe('getReviews', () => {
    it('should call API with correct slug and params', async () => {
      const slug = 'react-fundamentals'
      const params = { page: 1, limit: 10 }
      const mockResponse = {
        items: [],
        total: 0,
        page: 1,
        limit: 10,
      }

      ;(apiClient.get as jest.Mock).mockResolvedValueOnce(mockResponse)

      const result = await courseService.getReviews(slug, params)

      expect(apiClient.get).toHaveBeenCalledWith(
        API_ENDPOINTS.COURSES.REVIEWS(slug),
        { params }
      )
      expect(result).toEqual(mockResponse)
    })
  })

  describe('createReview', () => {
    it('should call API with correct slug and data', async () => {
      const slug = 'react-fundamentals'
      const reviewData = { rating: 5, comment: 'Great course!' }
      const mockResponse = {
        id: 1,
        rating: 5,
        comment: 'Great course!',
        user_name: 'Test User',
      }

      ;(apiClient.post as jest.Mock).mockResolvedValueOnce(mockResponse)

      const result = await courseService.createReview(slug, reviewData)

      expect(apiClient.post).toHaveBeenCalledWith(
        API_ENDPOINTS.COURSES.REVIEWS(slug),
        reviewData
      )
      expect(result).toEqual(mockResponse)
    })
  })

  describe('markReviewHelpful', () => {
    it('should call API with correct slug and review ID', async () => {
      const slug = 'react-fundamentals'
      const reviewId = 123
      const mockResponse = { message: 'Marked as helpful' }

      ;(apiClient.post as jest.Mock).mockResolvedValueOnce(mockResponse)

      const result = await courseService.markReviewHelpful(slug, reviewId)

      expect(apiClient.post).toHaveBeenCalledWith(
        API_ENDPOINTS.COURSES.REVIEW_HELPFUL(slug, reviewId)
      )
      expect(result).toEqual(mockResponse)
    })
  })

  describe('enrollCourse', () => {
    it('should call API with correct slug', async () => {
      const slug = 'react-fundamentals'
      const mockResponse = { message: 'Enrolled successfully' }

      ;(apiClient.post as jest.Mock).mockResolvedValueOnce(mockResponse)

      const result = await courseService.enrollCourse(slug)

      expect(apiClient.post).toHaveBeenCalledWith(
        API_ENDPOINTS.COURSES.ENROLL(slug)
      )
      expect(result).toEqual(mockResponse)
    })
  })

  describe('toggleWishlist', () => {
    it('should call API with correct slug', async () => {
      const slug = 'react-fundamentals'
      const mockResponse = { status: 'added', message: 'Added to wishlist' }

      ;(apiClient.post as jest.Mock).mockResolvedValueOnce(mockResponse)

      const result = await courseService.toggleWishlist(slug)

      expect(apiClient.post).toHaveBeenCalledWith(
        API_ENDPOINTS.COURSES.WISHLIST(slug)
      )
      expect(result).toEqual(mockResponse)
    })
  })
})
