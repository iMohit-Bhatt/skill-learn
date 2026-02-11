/**
 * Course Service
 * Handles course-related API calls
 */

import { API_ENDPOINTS } from '@/config/api.config'
import apiClient from '../client'
import {
  CourseListParams,
  CourseListResponse,
  CourseListItem,
  CourseDetail,
  ReviewListParams,
  ReviewListResponse,
  CreateReviewRequest,
  ReviewResponse,
  MessageResponse,
  ToggleResponse,
} from '@/types/api.types'

export const courseService = {
  /**
   * Get paginated list of courses with filters
   */
  async getCourses(params?: CourseListParams): Promise<CourseListResponse> {
    return apiClient.get<CourseListResponse>(API_ENDPOINTS.COURSES.LIST, {
      params: params as Record<string, string | number | boolean | undefined>,
    })
  },

  /**
   * Get featured courses
   */
  async getFeaturedCourses(): Promise<CourseListItem[]> {
    return apiClient.get<CourseListItem[]>(API_ENDPOINTS.COURSES.FEATURED)
  },

  /**
   * Get course details by slug
   */
  async getCourse(slug: string): Promise<CourseDetail> {
    return apiClient.get<CourseDetail>(API_ENDPOINTS.COURSES.DETAIL(slug))
  },

  /**
   * Get related courses
   */
  async getRelatedCourses(slug: string): Promise<CourseListItem[]> {
    return apiClient.get<CourseListItem[]>(API_ENDPOINTS.COURSES.RELATED(slug))
  },

  /**
   * Get course reviews
   */
  async getReviews(slug: string, params?: ReviewListParams): Promise<ReviewListResponse> {
    return apiClient.get<ReviewListResponse>(API_ENDPOINTS.COURSES.REVIEWS(slug), {
      params: params as Record<string, string | number | boolean | undefined>,
    })
  },

  /**
   * Create a course review
   */
  async createReview(slug: string, data: CreateReviewRequest): Promise<ReviewResponse> {
    return apiClient.post<ReviewResponse>(API_ENDPOINTS.COURSES.REVIEWS(slug), data)
  },

  /**
   * Mark a review as helpful
   */
  async markReviewHelpful(slug: string, reviewId: number): Promise<MessageResponse> {
    return apiClient.post<MessageResponse>(
      API_ENDPOINTS.COURSES.REVIEW_HELPFUL(slug, reviewId)
    )
  },

  /**
   * Enroll in a course
   */
  async enrollCourse(slug: string): Promise<MessageResponse> {
    return apiClient.post<MessageResponse>(API_ENDPOINTS.COURSES.ENROLL(slug))
  },

  /**
   * Toggle course wishlist status
   */
  async toggleWishlist(slug: string): Promise<ToggleResponse> {
    return apiClient.post<ToggleResponse>(API_ENDPOINTS.COURSES.WISHLIST(slug))
  },
}

export default courseService
