/**
 * Hooks Index
 * Re-export all hooks for convenient imports
 */

export { useApi, type UseApiResult, type UseApiOptions } from './useApi'
export { useMutation, type UseMutationResult, type UseMutationOptions } from './useMutation'
export { useAuth, type UseAuthResult } from './useAuth'
export {
  useCourses,
  useFeaturedCourses,
  useCourse,
  useRelatedCourses,
  useCourseReviews,
  useCreateReview,
  useMarkReviewHelpful,
  useEnrollCourse,
  useToggleWishlist,
  useCoursesWithParams,
} from './useCourses'
export {
  useInstructors,
  useInstructorStats,
  useInstructor,
  useInstructorCourses,
  useInstructorLiveClasses,
  useToggleFollow,
  useSendMessage,
} from './useInstructors'
export {
  useDashboardStats,
  useEnrolledCourses,
  useRecentActivity,
  useRecommendations,
  useLearningGoals,
  useUpdateLearningGoals,
} from './useDashboard'
