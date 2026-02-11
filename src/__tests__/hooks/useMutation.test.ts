/**
 * useMutation Hook Tests
 */

import { renderHook, act, waitFor } from '@testing-library/react'
import { useMutation } from '@/hooks/useMutation'

describe('useMutation', () => {
  describe('initial state', () => {
    it('should have correct initial state', () => {
      const mutationFn = jest.fn()
      const { result } = renderHook(() => useMutation(mutationFn))

      expect(result.current.data).toBeNull()
      expect(result.current.isLoading).toBe(false)
      expect(result.current.error).toBeNull()
      expect(result.current.isSuccess).toBe(false)
    })
  })

  describe('successful mutation', () => {
    it('should update state on successful mutation', async () => {
      const mockData = { id: 1, name: 'Created' }
      const mutationFn = jest.fn().mockResolvedValue(mockData)

      const { result } = renderHook(() => useMutation(mutationFn))

      await act(async () => {
        await result.current.mutate({ name: 'Test' })
      })

      expect(result.current.data).toEqual(mockData)
      expect(result.current.isSuccess).toBe(true)
      expect(result.current.isLoading).toBe(false)
      expect(result.current.error).toBeNull()
    })

    it('should call onSuccess callback', async () => {
      const mockData = { id: 1, name: 'Created' }
      const mutationFn = jest.fn().mockResolvedValue(mockData)
      const onSuccess = jest.fn()

      const { result } = renderHook(() =>
        useMutation(mutationFn, { onSuccess })
      )

      await act(async () => {
        await result.current.mutate({ name: 'Test' })
      })

      expect(onSuccess).toHaveBeenCalledWith(mockData)
    })

    it('should call onSettled callback on success', async () => {
      const mockData = { id: 1, name: 'Created' }
      const mutationFn = jest.fn().mockResolvedValue(mockData)
      const onSettled = jest.fn()

      const { result } = renderHook(() =>
        useMutation(mutationFn, { onSettled })
      )

      await act(async () => {
        await result.current.mutate({ name: 'Test' })
      })

      expect(onSettled).toHaveBeenCalled()
    })
  })

  describe('failed mutation', () => {
    it('should update error on failed mutation', async () => {
      const mockError = { status: 400, message: 'Bad Request' }
      const mutationFn = jest.fn().mockRejectedValue(mockError)

      const { result } = renderHook(() => useMutation(mutationFn))

      let thrownError: unknown
      await act(async () => {
        try {
          await result.current.mutate({ name: 'Test' })
        } catch (error) {
          thrownError = error
        }
      })

      expect(thrownError).toEqual(mockError)
      expect(result.current.error).toEqual(mockError)
      expect(result.current.isSuccess).toBe(false)
      expect(result.current.data).toBeNull()
    })

    it('should call onError callback', async () => {
      const mockError = { status: 400, message: 'Bad Request' }
      const mutationFn = jest.fn().mockRejectedValue(mockError)
      const onError = jest.fn()

      const { result } = renderHook(() =>
        useMutation(mutationFn, { onError })
      )

      await act(async () => {
        try {
          await result.current.mutate({ name: 'Test' })
        } catch {
          // Error expected
        }
      })

      expect(onError).toHaveBeenCalledWith(mockError)
    })

    it('should call onSettled callback on error', async () => {
      const mockError = { status: 400, message: 'Bad Request' }
      const mutationFn = jest.fn().mockRejectedValue(mockError)
      const onSettled = jest.fn()

      const { result } = renderHook(() =>
        useMutation(mutationFn, { onSettled })
      )

      await act(async () => {
        try {
          await result.current.mutate({ name: 'Test' })
        } catch {
          // Error expected
        }
      })

      expect(onSettled).toHaveBeenCalled()
    })
  })

  describe('loading state', () => {
    it('should set isLoading during mutation', async () => {
      let resolvePromise: (value: unknown) => void
      const mutationFn = jest.fn().mockImplementation(() => {
        return new Promise(resolve => {
          resolvePromise = resolve
        })
      })

      const { result } = renderHook(() => useMutation(mutationFn))

      act(() => {
        result.current.mutate({ name: 'Test' })
      })

      await waitFor(() => {
        expect(result.current.isLoading).toBe(true)
      })

      await act(async () => {
        resolvePromise({ id: 1 })
      })

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false)
      })
    })
  })

  describe('reset', () => {
    it('should reset state when reset is called', async () => {
      const mockData = { id: 1, name: 'Created' }
      const mutationFn = jest.fn().mockResolvedValue(mockData)

      const { result } = renderHook(() => useMutation(mutationFn))

      await act(async () => {
        await result.current.mutate({ name: 'Test' })
      })

      expect(result.current.data).toEqual(mockData)

      act(() => {
        result.current.reset()
      })

      expect(result.current.data).toBeNull()
      expect(result.current.isLoading).toBe(false)
      expect(result.current.error).toBeNull()
      expect(result.current.isSuccess).toBe(false)
    })
  })

  describe('multiple mutations', () => {
    it('should handle multiple sequential mutations', async () => {
      const mockData1 = { id: 1 }
      const mockData2 = { id: 2 }
      const mutationFn = jest
        .fn()
        .mockResolvedValueOnce(mockData1)
        .mockResolvedValueOnce(mockData2)

      const { result } = renderHook(() => useMutation(mutationFn))

      await act(async () => {
        await result.current.mutate({ name: 'First' })
      })

      expect(result.current.data).toEqual(mockData1)

      await act(async () => {
        await result.current.mutate({ name: 'Second' })
      })

      expect(result.current.data).toEqual(mockData2)
      expect(mutationFn).toHaveBeenCalledTimes(2)
    })
  })
})
