/**
 * useInstructors Hooks
 * Hooks for instructor-related data fetching
 */

import { instructorService } from '@/lib/api'
import {
  InstructorListParams,
  InstructorListResponse,
  InstructorDetail,
  InstructorStatsResponse,
  CourseListItem,
  LiveClassListItem,
  SendMessageRequest,
} from '@/types/api.types'
import { useApi } from './useApi'
import { useMutation } from './useMutation'

/**
 * Hook for fetching instructor list
 */
export function useInstructors(params?: InstructorListParams) {
  return useApi<InstructorListResponse>(
    () => instructorService.getInstructors(params),
  )
}

/**
 * Hook for fetching instructor stats
 */
export function useInstructorStats() {
  return useApi<InstructorStatsResponse>(
    () => instructorService.getStats(),
  )
}

/**
 * Hook for fetching single instructor
 */
export function useInstructor(slug: string) {
  return useApi<InstructorDetail>(
    () => instructorService.getInstructor(slug),
  )
}

/**
 * Hook for fetching instructor's courses
 */
export function useInstructorCourses(slug: string) {
  return useApi<CourseListItem[]>(
    () => instructorService.getInstructorCourses(slug),
  )
}

/**
 * Hook for fetching instructor's live classes
 */
export function useInstructorLiveClasses(slug: string) {
  return useApi<LiveClassListItem[]>(
    () => instructorService.getInstructorLiveClasses(slug),
  )
}

/**
 * Hook for toggling follow instructor
 */
export function useToggleFollow() {
  return useMutation<unknown, string>(
    (slug) => instructorService.toggleFollow(slug)
  )
}

/**
 * Hook for sending message to instructor
 */
export function useSendMessage(slug: string) {
  return useMutation<unknown, SendMessageRequest>(
    (data) => instructorService.sendMessage(slug, data)
  )
}
