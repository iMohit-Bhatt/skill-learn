/**
 * API Configuration
 * Environment-based configuration for API endpoints
 */

export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000,
} as const

export const API_ENDPOINTS = {
  // Health
  HEALTH: '/api/health',

  // Auth
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    ME: '/api/auth/me',
    FORGOT_PASSWORD: '/api/auth/forgot-password',
    GOOGLE: '/api/auth/google',
    FACEBOOK: '/api/auth/facebook',
  },

  // Courses
  COURSES: {
    LIST: '/api/courses',
    FEATURED: '/api/courses/featured',
    DETAIL: (slug: string) => `/api/courses/${slug}`,
    RELATED: (slug: string) => `/api/courses/${slug}/related`,
    REVIEWS: (slug: string) => `/api/courses/${slug}/reviews`,
    REVIEW_HELPFUL: (slug: string, reviewId: number) => `/api/courses/${slug}/reviews/${reviewId}/helpful`,
    ENROLL: (slug: string) => `/api/courses/${slug}/enroll`,
    WISHLIST: (slug: string) => `/api/courses/${slug}/wishlist`,
  },

  // Categories
  CATEGORIES: {
    LIST: '/api/categories',
  },

  // Instructors
  INSTRUCTORS: {
    LIST: '/api/instructors',
    STATS: '/api/instructors/stats',
    DETAIL: (slug: string) => `/api/instructors/${slug}`,
    COURSES: (slug: string) => `/api/instructors/${slug}/courses`,
    LIVE_CLASSES: (slug: string) => `/api/instructors/${slug}/live-classes`,
    REVIEWS: (slug: string) => `/api/instructors/${slug}/reviews`,
    FOLLOW: (slug: string) => `/api/instructors/${slug}/follow`,
    MESSAGE: (slug: string) => `/api/instructors/${slug}/message`,
  },

  // Live Classes
  LIVE_CLASSES: {
    LIST: '/api/live-classes',
    DETAIL: (slug: string) => `/api/live-classes/${slug}`,
    REGISTER: (slug: string) => `/api/live-classes/${slug}/register`,
  },

  // Dashboard
  DASHBOARD: {
    STATS: '/api/dashboard/stats',
    ENROLLED_COURSES: '/api/dashboard/enrolled-courses',
    RECENT_ACTIVITY: '/api/dashboard/recent-activity',
    RECOMMENDATIONS: '/api/dashboard/recommendations',
    LEARNING_GOALS: '/api/dashboard/learning-goals',
  },

  // Progress
  PROGRESS: {
    GET: (courseId: number) => `/api/progress/${courseId}`,
    UPDATE_LESSON: (courseId: number, lessonId: string) => `/api/progress/${courseId}/lesson/${lessonId}`,
    UPDATE_TIME: (courseId: number) => `/api/progress/${courseId}/time`,
  },

  // Certificates
  CERTIFICATES: {
    LIST: '/api/certificates',
    DETAIL: (certId: number) => `/api/certificates/${certId}`,
  },

  // User
  USER: {
    PROFILE: '/api/user/profile',
    PASSWORD: '/api/user/password',
    WISHLIST: '/api/user/wishlist',
  },

  // Search
  SEARCH: '/api/search',

  // Stats
  STATS: '/api/stats',
  TESTIMONIALS: '/api/testimonials',
} as const

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'skilllearn_access_token',
  REFRESH_TOKEN: 'skilllearn_refresh_token',
  USER: 'skilllearn_user',
} as const
