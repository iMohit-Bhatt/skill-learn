/**
 * useApi Hook Tests
 */

import { renderHook, act, waitFor } from '@testing-library/react'
import { useApi } from '@/hooks/useApi'

describe('useApi', () => {
  describe('initial state', () => {
    it('should have loading true by default when immediate is true', () => {
      const fetcher = jest.fn().mockResolvedValue({ data: 'test' })
      const { result } = renderHook(() => useApi(fetcher))

      expect(result.current.isLoading).toBe(true)
      expect(result.current.data).toBeNull()
      expect(result.current.error).toBeNull()
    })

    it('should have loading false when immediate is false', () => {
      const fetcher = jest.fn().mockResolvedValue({ data: 'test' })
      const { result } = renderHook(() => useApi(fetcher, { immediate: false }))

      expect(result.current.isLoading).toBe(false)
      expect(result.current.data).toBeNull()
    })
  })

  describe('successful fetch', () => {
    it('should update data on successful fetch', async () => {
      const mockData = { id: 1, name: 'Test' }
      const fetcher = jest.fn().mockResolvedValue(mockData)

      const { result } = renderHook(() => useApi(fetcher))

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false)
      })

      expect(result.current.data).toEqual(mockData)
      expect(result.current.error).toBeNull()
      expect(fetcher).toHaveBeenCalledTimes(1)
    })

    it('should call onSuccess callback', async () => {
      const mockData = { id: 1, name: 'Test' }
      const fetcher = jest.fn().mockResolvedValue(mockData)
      const onSuccess = jest.fn()

      const { result } = renderHook(() =>
        useApi(fetcher, { onSuccess })
      )

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false)
      })

      expect(onSuccess).toHaveBeenCalledWith(mockData)
    })
  })

  describe('failed fetch', () => {
    it('should update error on failed fetch', async () => {
      const mockError = { status: 500, message: 'Server Error' }
      const fetcher = jest.fn().mockRejectedValue(mockError)

      const { result } = renderHook(() => useApi(fetcher))

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false)
      })

      expect(result.current.error).toEqual(mockError)
      expect(result.current.data).toBeNull()
    })

    it('should call onError callback', async () => {
      const mockError = { status: 500, message: 'Server Error' }
      const fetcher = jest.fn().mockRejectedValue(mockError)
      const onError = jest.fn()

      const { result } = renderHook(() =>
        useApi(fetcher, { onError })
      )

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false)
      })

      expect(onError).toHaveBeenCalledWith(mockError)
    })
  })

  describe('refetch', () => {
    it('should refetch data when refetch is called', async () => {
      const mockData1 = { id: 1, name: 'First' }
      const mockData2 = { id: 2, name: 'Second' }
      const fetcher = jest
        .fn()
        .mockResolvedValueOnce(mockData1)
        .mockResolvedValueOnce(mockData2)

      const { result } = renderHook(() => useApi(fetcher))

      await waitFor(() => {
        expect(result.current.data).toEqual(mockData1)
      })

      await act(async () => {
        await result.current.refetch()
      })

      expect(result.current.data).toEqual(mockData2)
      expect(fetcher).toHaveBeenCalledTimes(2)
    })

    it('should set isRefreshing during refetch', async () => {
      const mockData = { id: 1, name: 'Test' }
      let resolvePromise: (value: unknown) => void
      const fetcher = jest.fn().mockImplementation(() => {
        return new Promise(resolve => {
          resolvePromise = resolve
        })
      })

      const { result } = renderHook(() => useApi(fetcher))

      // Wait for initial fetch to start
      await waitFor(() => {
        expect(fetcher).toHaveBeenCalledTimes(1)
      })

      // Resolve initial fetch
      await act(async () => {
        resolvePromise(mockData)
      })

      await waitFor(() => {
        expect(result.current.data).toEqual(mockData)
      })

      // Start refetch
      act(() => {
        result.current.refetch()
      })

      await waitFor(() => {
        expect(result.current.isRefreshing).toBe(true)
      })

      // Resolve refetch
      await act(async () => {
        resolvePromise(mockData)
      })

      await waitFor(() => {
        expect(result.current.isRefreshing).toBe(false)
      })
    })
  })

  describe('reset', () => {
    it('should reset state when reset is called', async () => {
      const mockData = { id: 1, name: 'Test' }
      const fetcher = jest.fn().mockResolvedValue(mockData)

      const { result } = renderHook(() => useApi(fetcher))

      await waitFor(() => {
        expect(result.current.data).toEqual(mockData)
      })

      act(() => {
        result.current.reset()
      })

      expect(result.current.data).toBeNull()
      expect(result.current.isLoading).toBe(false)
      expect(result.current.error).toBeNull()
    })
  })
})
