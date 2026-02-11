/**
 * Category Service Tests
 */

import { categoryService } from '@/lib/api/services/category.service'
import apiClient from '@/lib/api/client'
import { API_ENDPOINTS } from '@/config/api.config'

// Mock the API client
jest.mock('@/lib/api/client', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
  },
}))

describe('categoryService', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('getCategories', () => {
    it('should call API with correct endpoint', async () => {
      const mockCategories = [
        { id: 1, name: 'Web Development', slug: 'web-development', course_count: 10 },
        { id: 2, name: 'Mobile Development', slug: 'mobile-development', course_count: 5 },
      ]

      ;(apiClient.get as jest.Mock).mockResolvedValueOnce(mockCategories)

      const result = await categoryService.getCategories()

      expect(apiClient.get).toHaveBeenCalledWith(API_ENDPOINTS.CATEGORIES.LIST)
      expect(result).toEqual(mockCategories)
    })
  })
})
