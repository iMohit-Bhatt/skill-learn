/**
 * useMutation Hook
 * Hook for handling API mutations (POST, PUT, DELETE) with loading and error states
 */

import { useState, useCallback, useRef } from 'react'
import { ApiError } from '@/lib/api/client'

export interface UseMutationState<T> {
  data: T | null
  isLoading: boolean
  error: ApiError | null
  isSuccess: boolean
}

export interface UseMutationResult<T, V> extends UseMutationState<T> {
  mutate: (variables: V) => Promise<T>
  reset: () => void
}

export interface UseMutationOptions<T> {
  onSuccess?: (data: T) => void
  onError?: (error: ApiError) => void
  onSettled?: () => void
}

export function useMutation<T, V = void>(
  mutationFn: (variables: V) => Promise<T>,
  options: UseMutationOptions<T> = {}
): UseMutationResult<T, V> {
  const { onSuccess, onError, onSettled } = options

  const [state, setState] = useState<UseMutationState<T>>({
    data: null,
    isLoading: false,
    error: null,
    isSuccess: false,
  })

  const mutationFnRef = useRef(mutationFn)
  mutationFnRef.current = mutationFn

  const mutate = useCallback(async (variables: V): Promise<T> => {
    setState({
      data: null,
      isLoading: true,
      error: null,
      isSuccess: false,
    })

    try {
      const data = await mutationFnRef.current(variables)
      setState({
        data,
        isLoading: false,
        error: null,
        isSuccess: true,
      })
      onSuccess?.(data)
      onSettled?.()
      return data
    } catch (error) {
      const apiError = error as ApiError
      setState({
        data: null,
        isLoading: false,
        error: apiError,
        isSuccess: false,
      })
      onError?.(apiError)
      onSettled?.()
      throw apiError
    }
  }, [onSuccess, onError, onSettled])

  const reset = useCallback(() => {
    setState({
      data: null,
      isLoading: false,
      error: null,
      isSuccess: false,
    })
  }, [])

  return {
    ...state,
    mutate,
    reset,
  }
}

export default useMutation
