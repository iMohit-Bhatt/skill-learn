/**
 * API Types
 * TypeScript interfaces for API request/response schemas
 */

// ============================================================================
// Common Types
// ============================================================================

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  limit: number
  pages?: number
}

export interface MessageResponse {
  message: string
}

export interface ToggleResponse {
  status: string
  message: string
}

export interface ValidationError {
  loc: (string | number)[]
  msg: string
  type: string
}

export interface HTTPValidationError {
  detail: ValidationError[]
}

// ============================================================================
// Auth Types
// ============================================================================

export interface LoginRequest {
  email: string
  password: string
  user_type?: 'student' | 'instructor'
}

export interface RegisterRequest {
  name: string
  email: string
  password: string
  user_type?: 'student' | 'instructor'
}

export interface ForgotPasswordRequest {
  email: string
}

export interface OAuthRequest {
  token: string
  user_type?: 'student' | 'instructor'
}

export interface UserBrief {
  id: number
  name: string
  email: string
  user_type: string
  avatar: string | null
}

export interface TokenResponse {
  access_token: string
  refresh_token: string
  token_type: string
  user: UserBrief
}

export interface UserProfile {
  id: number
  name: string
  email: string
  user_type: string
  avatar: string | null
  is_active: boolean
  created_at: string | null
}

export interface UpdateProfileRequest {
  name?: string | null
  avatar?: string | null
}

export interface ChangePasswordRequest {
  current_password: string
  new_password: string
}

// ============================================================================
// Course Types
// ============================================================================

export interface CourseListItem {
  id: number
  title: string
  slug: string
  short_description: string | null
  price: number
  original_price: number | null
  thumbnail: string | null
  level: string
  duration: string | null
  rating: number
  review_count: number
  enrollment_count: number
  category_name: string | null
  instructor_name: string | null
  is_featured: boolean
}

export interface CourseDetail {
  id: number
  title: string
  slug: string
  description: string | null
  short_description: string | null
  price: number
  original_price: number | null
  thumbnail: string | null
  level: string
  duration: string | null
  language: string
  category_name: string | null
  category_slug: string | null
  instructor_name: string | null
  instructor_slug: string | null
  instructor_avatar: string | null
  is_featured: boolean
  what_you_learn: string[]
  curriculum: CurriculumModule[]
  rating: number
  review_count: number
  enrollment_count: number
  created_at: string | null
}

export interface CurriculumModule {
  id: string
  title: string
  lessons: CurriculumLesson[]
  duration: string
}

export interface CurriculumLesson {
  id: string
  title: string
  duration: string
  type: 'video' | 'quiz' | 'assignment' | 'reading'
  is_preview?: boolean
}

export interface CourseListParams {
  search?: string
  category?: string
  level?: string
  priceMin?: number
  priceMax?: number
  rating?: number
  sort?: 'popular' | 'newest' | 'price-low' | 'price-high' | 'rating'
  page?: number
  limit?: number
}

export type CourseListResponse = PaginatedResponse<CourseListItem>

// ============================================================================
// Review Types
// ============================================================================

export interface ReviewResponse {
  id: number
  rating: number
  comment: string | null
  helpful_count: number
  user_name: string | null
  user_avatar: string | null
  created_at: string | null
}

export interface CreateReviewRequest {
  rating: number
  comment?: string | null
}

export interface ReviewListParams {
  page?: number
  limit?: number
}

export type ReviewListResponse = PaginatedResponse<ReviewResponse>

// ============================================================================
// Category Types
// ============================================================================

export interface CategoryResponse {
  id: number
  name: string
  slug: string
  description: string | null
  icon: string | null
  course_count: number
}

// ============================================================================
// Instructor Types
// ============================================================================

export interface InstructorListItem {
  id: number
  name: string
  slug: string
  avatar: string | null
  bio: string | null
  expertise: string[]
  total_students: number
  total_courses: number
  average_rating: number
}

export interface InstructorDetail extends InstructorListItem {
  social_links: Record<string, string>
}

export interface InstructorListParams {
  search?: string
  expertise?: string
  sort?: 'rating' | 'students' | 'courses'
  page?: number
  limit?: number
}

export type InstructorListResponse = PaginatedResponse<InstructorListItem>

export interface InstructorStatsResponse {
  total_instructors: number
  total_students: number
  total_courses: number
  average_rating: number
}

export interface SendMessageRequest {
  subject: string
  content: string
}

// ============================================================================
// Live Class Types
// ============================================================================

export interface LiveClassListItem {
  id: number
  title: string
  slug: string
  description: string | null
  status: 'Upcoming' | 'Live' | 'Recorded'
  scheduled_at: string | null
  duration: number
  thumbnail: string | null
  max_participants: number
  registered_count: number
  category_name: string | null
  instructor_name: string | null
}

export interface LiveClassDetail extends LiveClassListItem {}

export interface LiveClassListParams {
  search?: string
  category?: string
  status?: 'Live' | 'Upcoming' | 'Recorded'
  page?: number
  limit?: number
}

export type LiveClassListResponse = PaginatedResponse<LiveClassListItem>

// ============================================================================
// Dashboard Types
// ============================================================================

export interface DashboardStats {
  enrolled_count: number
  completed_count: number
  certificates_count: number
  total_learning_time: number
}

export interface EnrolledCourseItem {
  id: number
  course_id: number
  title: string
  slug: string
  thumbnail: string | null
  instructor_name: string | null
  status: string
  progress_percentage: number
  enrolled_at: string | null
}

export interface EnrolledCoursesParams {
  search?: string
  status?: 'all' | 'in-progress' | 'completed' | 'not-started'
  page?: number
  limit?: number
}

export type EnrolledCoursesResponse = PaginatedResponse<EnrolledCourseItem>

export interface ActivityItem {
  id: number
  type: string
  description: string
  metadata: Record<string, unknown>
  created_at: string | null
}

export interface RecommendationItem {
  id: number
  title: string
  slug: string
  thumbnail: string | null
  price: number
  rating: number
  instructor_name: string | null
}

export interface LearningGoalResponse {
  weekly_target_hours: number
  current_hours: number
  progress_percentage: number
}

export interface UpdateLearningGoalRequest {
  weekly_target_hours: number
}

// ============================================================================
// Progress Types
// ============================================================================

export interface ProgressResponse {
  course_id: number
  completed_lessons: string[]
  percentage: number
  time_spent: number
  last_accessed_lesson: string | null
}

export interface UpdateLessonRequest {
  completed?: boolean
}

export interface UpdateTimeRequest {
  minutes: number
}

// ============================================================================
// Certificate Types
// ============================================================================

export interface CertificateResponse {
  id: number
  course_id: number
  certificate_number: string
  issued_at: string | null
  download_url: string | null
  course_title: string | null
}

// ============================================================================
// Wishlist Types
// ============================================================================

export interface WishlistCourseResponse {
  id: number
  course_id: number
  course_title: string | null
  course_slug: string | null
  course_thumbnail: string | null
  course_price: number | null
  created_at: string | null
}

// ============================================================================
// Search Types
// ============================================================================

export interface SearchResultItem {
  id: number
  type: string
  title: string
  slug: string
  description: string | null
  thumbnail: string | null
}

export interface SearchResponse {
  items: SearchResultItem[]
  total: number
  query: string
}

export interface SearchParams {
  q: string
  type?: 'courses' | 'instructors' | 'live-classes'
}

// ============================================================================
// Platform Stats Types
// ============================================================================

export interface PlatformStats {
  active_students: number
  video_courses: number
  average_rating: number
  completion_rate: number
}

export interface TestimonialResponse {
  id: number
  user_name: string
  user_avatar: string | null
  user_role: string | null
  content: string
  rating: number
}
