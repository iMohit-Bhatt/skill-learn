/**
 * useCourses Hooks
 * Hooks for course-related data fetching
 */

import { useCallback } from 'react'
import { courseService } from '@/lib/api'
import {
  CourseListParams,
  CourseListResponse,
  CourseListItem,
  CourseDetail,
  ReviewListParams,
  ReviewListResponse,
  CreateReviewRequest,
} from '@/types/api.types'
import { useApi } from './useApi'
import { useMutation } from './useMutation'

/**
 * Hook for fetching course list
 */
export function useCourses(params?: CourseListParams) {
  return useApi<CourseListResponse>(
    () => courseService.getCourses(params),
  )
}

/**
 * Hook for fetching featured courses
 */
export function useFeaturedCourses() {
  return useApi<CourseListItem[]>(
    () => courseService.getFeaturedCourses(),
  )
}

/**
 * Hook for fetching single course
 */
export function useCourse(slug: string) {
  return useApi<CourseDetail>(
    () => courseService.getCourse(slug),
  )
}

/**
 * Hook for fetching related courses
 */
export function useRelatedCourses(slug: string) {
  return useApi<CourseListItem[]>(
    () => courseService.getRelatedCourses(slug),
  )
}

/**
 * Hook for fetching course reviews
 */
export function useCourseReviews(slug: string, params?: ReviewListParams) {
  return useApi<ReviewListResponse>(
    () => courseService.getReviews(slug, params),
  )
}

/**
 * Hook for creating a course review
 */
export function useCreateReview(slug: string) {
  return useMutation<unknown, CreateReviewRequest>(
    (data) => courseService.createReview(slug, data)
  )
}

/**
 * Hook for marking review as helpful
 */
export function useMarkReviewHelpful(slug: string) {
  return useMutation<unknown, number>(
    (reviewId) => courseService.markReviewHelpful(slug, reviewId)
  )
}

/**
 * Hook for enrolling in a course
 */
export function useEnrollCourse() {
  return useMutation<unknown, string>(
    (slug) => courseService.enrollCourse(slug)
  )
}

/**
 * Hook for toggling course wishlist
 */
export function useToggleWishlist() {
  return useMutation<unknown, string>(
    (slug) => courseService.toggleWishlist(slug)
  )
}

/**
 * Hook for courses with dynamic params (refetch on param change)
 */
export function useCoursesWithParams() {
  const api = useApi<CourseListResponse>(
    () => Promise.resolve({ items: [], total: 0, page: 1, limit: 12, pages: 0 }),
    { immediate: false }
  )

  const fetchCourses = useCallback(async (params?: CourseListParams) => {
    const data = await courseService.getCourses(params)
    return data
  }, [])

  return {
    ...api,
    fetchCourses,
  }
}
