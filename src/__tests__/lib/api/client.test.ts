/**
 * API Client Tests
 */

import { apiClient, tokenManager, ApiError } from '@/lib/api/client'
import { API_CONFIG, STORAGE_KEYS } from '@/config/api.config'

describe('tokenManager', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('getAccessToken', () => {
    it('should return null when no token is stored', () => {
      ;(localStorage.getItem as jest.Mock).mockReturnValue(null)
      expect(tokenManager.getAccessToken()).toBeNull()
    })

    it('should return the stored access token', () => {
      const token = 'test-access-token'
      ;(localStorage.getItem as jest.Mock).mockReturnValue(token)
      expect(tokenManager.getAccessToken()).toBe(token)
      expect(localStorage.getItem).toHaveBeenCalledWith(STORAGE_KEYS.ACCESS_TOKEN)
    })
  })

  describe('getRefreshToken', () => {
    it('should return null when no token is stored', () => {
      ;(localStorage.getItem as jest.Mock).mockReturnValue(null)
      expect(tokenManager.getRefreshToken()).toBeNull()
    })

    it('should return the stored refresh token', () => {
      const token = 'test-refresh-token'
      ;(localStorage.getItem as jest.Mock).mockReturnValue(token)
      expect(tokenManager.getRefreshToken()).toBe(token)
      expect(localStorage.getItem).toHaveBeenCalledWith(STORAGE_KEYS.REFRESH_TOKEN)
    })
  })

  describe('setTokens', () => {
    it('should store both access and refresh tokens', () => {
      const accessToken = 'access-token'
      const refreshToken = 'refresh-token'

      tokenManager.setTokens(accessToken, refreshToken)

      expect(localStorage.setItem).toHaveBeenCalledWith(
        STORAGE_KEYS.ACCESS_TOKEN,
        accessToken
      )
      expect(localStorage.setItem).toHaveBeenCalledWith(
        STORAGE_KEYS.REFRESH_TOKEN,
        refreshToken
      )
    })
  })

  describe('clearTokens', () => {
    it('should remove all auth-related items from localStorage', () => {
      tokenManager.clearTokens()

      expect(localStorage.removeItem).toHaveBeenCalledWith(STORAGE_KEYS.ACCESS_TOKEN)
      expect(localStorage.removeItem).toHaveBeenCalledWith(STORAGE_KEYS.REFRESH_TOKEN)
      expect(localStorage.removeItem).toHaveBeenCalledWith(STORAGE_KEYS.USER)
    })
  })

  describe('isAuthenticated', () => {
    it('should return false when no token is stored', () => {
      ;(localStorage.getItem as jest.Mock).mockReturnValue(null)
      expect(tokenManager.isAuthenticated()).toBe(false)
    })

    it('should return true when token is stored', () => {
      ;(localStorage.getItem as jest.Mock).mockReturnValue('some-token')
      expect(tokenManager.isAuthenticated()).toBe(true)
    })
  })
})

describe('apiClient', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    ;(localStorage.getItem as jest.Mock).mockReturnValue(null)
  })

  describe('get', () => {
    it('should make a GET request and return data', async () => {
      const mockData = { id: 1, name: 'Test' }
      ;(global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        headers: new Headers({ 'content-type': 'application/json' }),
        text: () => Promise.resolve(JSON.stringify(mockData)),
      })

      const result = await apiClient.get('/api/test')

      expect(global.fetch).toHaveBeenCalledWith(
        `${API_CONFIG.BASE_URL}/api/test`,
        expect.objectContaining({
          method: 'GET',
          headers: expect.objectContaining({
            'Content-Type': 'application/json',
          }),
        })
      )
      expect(result).toEqual(mockData)
    })

    it('should include query params in the URL', async () => {
      ;(global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        headers: new Headers({ 'content-type': 'application/json' }),
        text: () => Promise.resolve('{}'),
      })

      await apiClient.get('/api/test', {
        params: { search: 'query', page: 1 },
      })

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('search=query'),
        expect.anything()
      )
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('page=1'),
        expect.anything()
      )
    })

    it('should add auth header when token is present', async () => {
      const token = 'test-token'
      ;(localStorage.getItem as jest.Mock).mockReturnValue(token)
      ;(global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        headers: new Headers({ 'content-type': 'application/json' }),
        text: () => Promise.resolve('{}'),
      })

      await apiClient.get('/api/test')

      expect(global.fetch).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          headers: expect.objectContaining({
            Authorization: `Bearer ${token}`,
          }),
        })
      )
    })

    it('should not add auth header when skipAuth is true', async () => {
      const token = 'test-token'
      ;(localStorage.getItem as jest.Mock).mockReturnValue(token)
      ;(global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        headers: new Headers({ 'content-type': 'application/json' }),
        text: () => Promise.resolve('{}'),
      })

      await apiClient.get('/api/test', { skipAuth: true })

      expect(global.fetch).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          headers: expect.not.objectContaining({
            Authorization: expect.any(String),
          }),
        })
      )
    })
  })

  describe('post', () => {
    it('should make a POST request with JSON body', async () => {
      const requestData = { email: 'test@example.com', password: 'password' }
      const responseData = { token: 'abc123' }

      ;(global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        headers: new Headers({ 'content-type': 'application/json' }),
        text: () => Promise.resolve(JSON.stringify(responseData)),
      })

      const result = await apiClient.post('/api/login', requestData)

      expect(global.fetch).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify(requestData),
        })
      )
      expect(result).toEqual(responseData)
    })
  })

  describe('put', () => {
    it('should make a PUT request', async () => {
      const requestData = { name: 'Updated Name' }

      ;(global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        headers: new Headers({ 'content-type': 'application/json' }),
        text: () => Promise.resolve(JSON.stringify(requestData)),
      })

      await apiClient.put('/api/user', requestData)

      expect(global.fetch).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          method: 'PUT',
          body: JSON.stringify(requestData),
        })
      )
    })
  })

  describe('delete', () => {
    it('should make a DELETE request', async () => {
      ;(global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        headers: new Headers({ 'content-type': 'application/json' }),
        text: () => Promise.resolve('{}'),
      })

      await apiClient.delete('/api/item/1')

      expect(global.fetch).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          method: 'DELETE',
        })
      )
    })
  })

  describe('error handling', () => {
    it('should throw ApiError on non-ok response', async () => {
      ;(global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 400,
        statusText: 'Bad Request',
        json: () => Promise.resolve({ detail: 'Invalid data' }),
      })

      await expect(apiClient.get('/api/test')).rejects.toMatchObject({
        status: 400,
        message: 'Invalid data',
      })
    })

    it('should handle 401 unauthorized', async () => {
      const dispatchSpy = jest.spyOn(window, 'dispatchEvent')

      ;(global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 401,
        statusText: 'Unauthorized',
        json: () => Promise.resolve({ detail: 'Not authenticated' }),
      })

      await expect(apiClient.get('/api/test')).rejects.toMatchObject({
        status: 401,
        isUnauthorized: true,
      })

      expect(dispatchSpy).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'auth:logout' })
      )

      dispatchSpy.mockRestore()
    })

    it('should handle validation errors', async () => {
      const validationError = {
        detail: [
          { loc: ['body', 'email'], msg: 'Invalid email', type: 'value_error' },
        ],
      }

      ;(global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 422,
        statusText: 'Unprocessable Entity',
        json: () => Promise.resolve(validationError),
      })

      await expect(apiClient.get('/api/test')).rejects.toMatchObject({
        status: 422,
        message: 'Invalid email',
        details: validationError,
      })
    })

    it('should handle network errors', async () => {
      ;(global.fetch as jest.Mock).mockRejectedValueOnce(
        new Error('Network error')
      )

      await expect(apiClient.get('/api/test')).rejects.toMatchObject({
        status: 0,
        message: 'Network error',
        isNetworkError: true,
      })
    })
  })

  describe('empty responses', () => {
    it('should handle empty response body', async () => {
      ;(global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        headers: new Headers({ 'content-type': 'application/json' }),
        text: () => Promise.resolve(''),
      })

      const result = await apiClient.get('/api/test')
      expect(result).toEqual({})
    })

    it('should handle non-JSON content type', async () => {
      ;(global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        headers: new Headers({ 'content-type': 'text/plain' }),
        text: () => Promise.resolve('OK'),
      })

      const result = await apiClient.get('/api/test')
      expect(result).toEqual({})
    })
  })
})
