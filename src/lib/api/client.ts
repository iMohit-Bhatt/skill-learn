/**
 * API Client
 * Centralized HTTP client with interceptors, error handling, and retry logic
 */

import { API_CONFIG, STORAGE_KEYS } from '@/config/api.config'
import { HTTPValidationError } from '@/types/api.types'

// ============================================================================
// Types
// ============================================================================

export interface ApiError {
  status: number
  message: string
  details?: HTTPValidationError
  isNetworkError?: boolean
  isUnauthorized?: boolean
}

export interface RequestConfig extends RequestInit {
  params?: Record<string, string | number | boolean | undefined>
  timeout?: number
  retries?: number
  skipAuth?: boolean
}

type RequestInterceptor = (config: RequestConfig) => RequestConfig | Promise<RequestConfig>
type ResponseInterceptor = (response: Response) => Response | Promise<Response>
type ErrorInterceptor = (error: ApiError) => ApiError | Promise<ApiError>

// ============================================================================
// Token Management
// ============================================================================

export const tokenManager = {
  getAccessToken(): string | null {
    if (typeof window === 'undefined') return null
    return localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)
  },

  getRefreshToken(): string | null {
    if (typeof window === 'undefined') return null
    return localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN)
  },

  setTokens(accessToken: string, refreshToken: string): void {
    if (typeof window === 'undefined') return
    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, accessToken)
    localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refreshToken)
  },

  clearTokens(): void {
    if (typeof window === 'undefined') return
    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN)
    localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN)
    localStorage.removeItem(STORAGE_KEYS.USER)
  },

  isAuthenticated(): boolean {
    return !!this.getAccessToken()
  },
}

// ============================================================================
// API Client Class
// ============================================================================

class ApiClient {
  private baseUrl: string
  private defaultTimeout: number
  private requestInterceptors: RequestInterceptor[] = []
  private responseInterceptors: ResponseInterceptor[] = []
  private errorInterceptors: ErrorInterceptor[] = []

  constructor(baseUrl: string = API_CONFIG.BASE_URL, timeout: number = API_CONFIG.TIMEOUT) {
    this.baseUrl = baseUrl
    this.defaultTimeout = timeout
    this.setupDefaultInterceptors()
  }

  private setupDefaultInterceptors(): void {
    // Add auth token to requests
    this.addRequestInterceptor((config) => {
      if (config.skipAuth) return config

      const token = tokenManager.getAccessToken()
      if (token) {
        config.headers = {
          ...config.headers,
          Authorization: `Bearer ${token}`,
        }
      }
      return config
    })

    // Handle 401 errors
    this.addErrorInterceptor((error) => {
      if (error.isUnauthorized) {
        tokenManager.clearTokens()
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('auth:logout'))
        }
      }
      return error
    })
  }

  addRequestInterceptor(interceptor: RequestInterceptor): void {
    this.requestInterceptors.push(interceptor)
  }

  addResponseInterceptor(interceptor: ResponseInterceptor): void {
    this.responseInterceptors.push(interceptor)
  }

  addErrorInterceptor(interceptor: ErrorInterceptor): void {
    this.errorInterceptors.push(interceptor)
  }

  private buildUrl(endpoint: string, params?: Record<string, string | number | boolean | undefined>): string {
    const url = new URL(endpoint, this.baseUrl)

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          url.searchParams.append(key, String(value))
        }
      })
    }

    return url.toString()
  }

  private async runRequestInterceptors(config: RequestConfig): Promise<RequestConfig> {
    let result = config
    for (const interceptor of this.requestInterceptors) {
      result = await interceptor(result)
    }
    return result
  }

  private async runResponseInterceptors(response: Response): Promise<Response> {
    let result = response
    for (const interceptor of this.responseInterceptors) {
      result = await interceptor(result)
    }
    return result
  }

  private async runErrorInterceptors(error: ApiError): Promise<ApiError> {
    let result = error
    for (const interceptor of this.errorInterceptors) {
      result = await interceptor(result)
    }
    return result
  }

  private async parseErrorResponse(response: Response): Promise<ApiError> {
    let message = 'An error occurred'
    let details: HTTPValidationError | undefined

    try {
      const data = await response.json()
      if (data.detail) {
        if (typeof data.detail === 'string') {
          message = data.detail
        } else if (Array.isArray(data.detail)) {
          details = { detail: data.detail }
          message = data.detail.map((e: { msg: string }) => e.msg).join(', ')
        }
      } else if (data.message) {
        message = data.message
      }
    } catch {
      message = response.statusText || 'An error occurred'
    }

    return {
      status: response.status,
      message,
      details,
      isUnauthorized: response.status === 401,
    }
  }

  private async fetchWithTimeout(
    url: string,
    config: RequestInit,
    timeout: number
  ): Promise<Response> {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), timeout)

    try {
      const response = await fetch(url, {
        ...config,
        signal: controller.signal,
      })
      return response
    } finally {
      clearTimeout(timeoutId)
    }
  }

  private async fetchWithRetry(
    url: string,
    config: RequestInit,
    timeout: number,
    retries: number
  ): Promise<Response> {
    let lastError: Error | null = null

    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        const response = await this.fetchWithTimeout(url, config, timeout)
        return response
      } catch (error) {
        lastError = error as Error

        // Don't retry on abort
        if ((error as Error).name === 'AbortError') {
          throw error
        }

        // Wait before retrying
        if (attempt < retries) {
          await new Promise(resolve =>
            setTimeout(resolve, API_CONFIG.RETRY_DELAY * Math.pow(2, attempt))
          )
        }
      }
    }

    throw lastError
  }

  async request<T>(endpoint: string, config: RequestConfig = {}): Promise<T> {
    const {
      params,
      timeout = this.defaultTimeout,
      retries = 0,
      skipAuth,
      ...fetchConfig
    } = await this.runRequestInterceptors(config)

    const url = this.buildUrl(endpoint, params)

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...fetchConfig.headers,
    }

    try {
      let response = await this.fetchWithRetry(
        url,
        { ...fetchConfig, headers },
        timeout,
        retries
      )

      response = await this.runResponseInterceptors(response)

      if (!response.ok) {
        let error = await this.parseErrorResponse(response)
        error = await this.runErrorInterceptors(error)
        throw error
      }

      // Handle empty responses
      const contentType = response.headers.get('content-type')
      if (!contentType || !contentType.includes('application/json')) {
        return {} as T
      }

      const text = await response.text()
      if (!text) {
        return {} as T
      }

      return JSON.parse(text) as T
    } catch (error) {
      if ((error as ApiError).status !== undefined) {
        throw error
      }

      // Network error
      const networkError: ApiError = {
        status: 0,
        message: (error as Error).message || 'Network error',
        isNetworkError: true,
      }

      throw await this.runErrorInterceptors(networkError)
    }
  }

  async get<T>(endpoint: string, config: RequestConfig = {}): Promise<T> {
    return this.request<T>(endpoint, { ...config, method: 'GET' })
  }

  async post<T>(endpoint: string, data?: unknown, config: RequestConfig = {}): Promise<T> {
    return this.request<T>(endpoint, {
      ...config,
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  async put<T>(endpoint: string, data?: unknown, config: RequestConfig = {}): Promise<T> {
    return this.request<T>(endpoint, {
      ...config,
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  async patch<T>(endpoint: string, data?: unknown, config: RequestConfig = {}): Promise<T> {
    return this.request<T>(endpoint, {
      ...config,
      method: 'PATCH',
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  async delete<T>(endpoint: string, config: RequestConfig = {}): Promise<T> {
    return this.request<T>(endpoint, { ...config, method: 'DELETE' })
  }
}

// ============================================================================
// Singleton Instance
// ============================================================================

export const apiClient = new ApiClient()

export default apiClient
