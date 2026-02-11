/**
 * API Config Tests
 */

import { API_CONFIG, API_ENDPOINTS, STORAGE_KEYS } from '@/config/api.config'

describe('API_CONFIG', () => {
  it('should have correct default values', () => {
    expect(API_CONFIG.BASE_URL).toBe('http://localhost:8000')
    expect(API_CONFIG.TIMEOUT).toBe(30000)
    expect(API_CONFIG.RETRY_ATTEMPTS).toBe(3)
    expect(API_CONFIG.RETRY_DELAY).toBe(1000)
  })
})

describe('STORAGE_KEYS', () => {
  it('should have correct storage key values', () => {
    expect(STORAGE_KEYS.ACCESS_TOKEN).toBe('skilllearn_access_token')
    expect(STORAGE_KEYS.REFRESH_TOKEN).toBe('skilllearn_refresh_token')
    expect(STORAGE_KEYS.USER).toBe('skilllearn_user')
  })
})

describe('API_ENDPOINTS', () => {
  describe('Auth endpoints', () => {
    it('should have correct auth endpoints', () => {
      expect(API_ENDPOINTS.AUTH.LOGIN).toBe('/api/auth/login')
      expect(API_ENDPOINTS.AUTH.REGISTER).toBe('/api/auth/register')
      expect(API_ENDPOINTS.AUTH.LOGOUT).toBe('/api/auth/logout')
      expect(API_ENDPOINTS.AUTH.ME).toBe('/api/auth/me')
      expect(API_ENDPOINTS.AUTH.FORGOT_PASSWORD).toBe('/api/auth/forgot-password')
    })
  })

  describe('Course endpoints', () => {
    it('should have correct static course endpoints', () => {
      expect(API_ENDPOINTS.COURSES.LIST).toBe('/api/courses')
      expect(API_ENDPOINTS.COURSES.FEATURED).toBe('/api/courses/featured')
    })

    it('should generate correct dynamic course endpoints', () => {
      expect(API_ENDPOINTS.COURSES.DETAIL('test-course')).toBe('/api/courses/test-course')
      expect(API_ENDPOINTS.COURSES.RELATED('test-course')).toBe('/api/courses/test-course/related')
      expect(API_ENDPOINTS.COURSES.REVIEWS('test-course')).toBe('/api/courses/test-course/reviews')
      expect(API_ENDPOINTS.COURSES.REVIEW_HELPFUL('test-course', 123)).toBe(
        '/api/courses/test-course/reviews/123/helpful'
      )
      expect(API_ENDPOINTS.COURSES.ENROLL('test-course')).toBe('/api/courses/test-course/enroll')
      expect(API_ENDPOINTS.COURSES.WISHLIST('test-course')).toBe('/api/courses/test-course/wishlist')
    })
  })

  describe('Instructor endpoints', () => {
    it('should have correct static instructor endpoints', () => {
      expect(API_ENDPOINTS.INSTRUCTORS.LIST).toBe('/api/instructors')
      expect(API_ENDPOINTS.INSTRUCTORS.STATS).toBe('/api/instructors/stats')
    })

    it('should generate correct dynamic instructor endpoints', () => {
      expect(API_ENDPOINTS.INSTRUCTORS.DETAIL('john-doe')).toBe('/api/instructors/john-doe')
      expect(API_ENDPOINTS.INSTRUCTORS.COURSES('john-doe')).toBe('/api/instructors/john-doe/courses')
      expect(API_ENDPOINTS.INSTRUCTORS.LIVE_CLASSES('john-doe')).toBe(
        '/api/instructors/john-doe/live-classes'
      )
      expect(API_ENDPOINTS.INSTRUCTORS.FOLLOW('john-doe')).toBe('/api/instructors/john-doe/follow')
      expect(API_ENDPOINTS.INSTRUCTORS.MESSAGE('john-doe')).toBe('/api/instructors/john-doe/message')
    })
  })

  describe('Live class endpoints', () => {
    it('should have correct static live class endpoints', () => {
      expect(API_ENDPOINTS.LIVE_CLASSES.LIST).toBe('/api/live-classes')
    })

    it('should generate correct dynamic live class endpoints', () => {
      expect(API_ENDPOINTS.LIVE_CLASSES.DETAIL('react-workshop')).toBe(
        '/api/live-classes/react-workshop'
      )
      expect(API_ENDPOINTS.LIVE_CLASSES.REGISTER('react-workshop')).toBe(
        '/api/live-classes/react-workshop/register'
      )
    })
  })

  describe('Dashboard endpoints', () => {
    it('should have correct dashboard endpoints', () => {
      expect(API_ENDPOINTS.DASHBOARD.STATS).toBe('/api/dashboard/stats')
      expect(API_ENDPOINTS.DASHBOARD.ENROLLED_COURSES).toBe('/api/dashboard/enrolled-courses')
      expect(API_ENDPOINTS.DASHBOARD.RECENT_ACTIVITY).toBe('/api/dashboard/recent-activity')
      expect(API_ENDPOINTS.DASHBOARD.RECOMMENDATIONS).toBe('/api/dashboard/recommendations')
      expect(API_ENDPOINTS.DASHBOARD.LEARNING_GOALS).toBe('/api/dashboard/learning-goals')
    })
  })

  describe('Progress endpoints', () => {
    it('should generate correct progress endpoints', () => {
      expect(API_ENDPOINTS.PROGRESS.GET(1)).toBe('/api/progress/1')
      expect(API_ENDPOINTS.PROGRESS.UPDATE_LESSON(1, 'lesson-1')).toBe(
        '/api/progress/1/lesson/lesson-1'
      )
      expect(API_ENDPOINTS.PROGRESS.UPDATE_TIME(1)).toBe('/api/progress/1/time')
    })
  })

  describe('Certificate endpoints', () => {
    it('should have correct certificate endpoints', () => {
      expect(API_ENDPOINTS.CERTIFICATES.LIST).toBe('/api/certificates')
      expect(API_ENDPOINTS.CERTIFICATES.DETAIL(1)).toBe('/api/certificates/1')
    })
  })

  describe('User endpoints', () => {
    it('should have correct user endpoints', () => {
      expect(API_ENDPOINTS.USER.PROFILE).toBe('/api/user/profile')
      expect(API_ENDPOINTS.USER.PASSWORD).toBe('/api/user/password')
      expect(API_ENDPOINTS.USER.WISHLIST).toBe('/api/user/wishlist')
    })
  })

  describe('Other endpoints', () => {
    it('should have correct search and stats endpoints', () => {
      expect(API_ENDPOINTS.SEARCH).toBe('/api/search')
      expect(API_ENDPOINTS.STATS).toBe('/api/stats')
      expect(API_ENDPOINTS.TESTIMONIALS).toBe('/api/testimonials')
      expect(API_ENDPOINTS.CATEGORIES.LIST).toBe('/api/categories')
    })
  })
})
