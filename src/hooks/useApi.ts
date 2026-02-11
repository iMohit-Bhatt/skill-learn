/**
 * useApi Hook
 * Generic hook for API data fetching with loading, error, and refresh states
 */

import { useState, useEffect, useCallback, useRef } from 'react'
import { ApiError } from '@/lib/api/client'

export interface UseApiState<T> {
  data: T | null
  isLoading: boolean
  error: ApiError | null
  isRefreshing: boolean
}

export interface UseApiResult<T> extends UseApiState<T> {
  refetch: () => Promise<void>
  reset: () => void
}

export interface UseApiOptions {
  immediate?: boolean
  onSuccess?: <T>(data: T) => void
  onError?: (error: ApiError) => void
}

export function useApi<T>(
  fetcher: () => Promise<T>,
  options: UseApiOptions = {}
): UseApiResult<T> {
  const { immediate = true, onSuccess, onError } = options

  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    isLoading: immediate,
    error: null,
    isRefreshing: false,
  })

  const isMounted = useRef(true)
  const fetcherRef = useRef(fetcher)
  fetcherRef.current = fetcher

  const execute = useCallback(async (isRefresh = false) => {
    setState(prev => ({
      ...prev,
      isLoading: !isRefresh,
      isRefreshing: isRefresh,
      error: null,
    }))

    try {
      const data = await fetcherRef.current()
      if (isMounted.current) {
        setState({
          data,
          isLoading: false,
          error: null,
          isRefreshing: false,
        })
        onSuccess?.(data)
      }
    } catch (error) {
      if (isMounted.current) {
        const apiError = error as ApiError
        setState(prev => ({
          ...prev,
          isLoading: false,
          isRefreshing: false,
          error: apiError,
        }))
        onError?.(apiError)
      }
    }
  }, [onSuccess, onError])

  const refetch = useCallback(async () => {
    await execute(true)
  }, [execute])

  const reset = useCallback(() => {
    setState({
      data: null,
      isLoading: false,
      error: null,
      isRefreshing: false,
    })
  }, [])

  useEffect(() => {
    isMounted.current = true
    if (immediate) {
      execute()
    }
    return () => {
      isMounted.current = false
    }
  }, [immediate, execute])

  return {
    ...state,
    refetch,
    reset,
  }
}

export default useApi
