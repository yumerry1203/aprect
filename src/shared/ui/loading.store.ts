import { create } from 'zustand'

interface LoadingStore {
  isLoading: boolean
  message: string
  show: (message?: string) => void
  hide: () => void
}

/**
 * Loading Store
 * 
 * ## 사용법
 * ```tsx
 * import { useLoadingStore } from '@/stores/loading.store'
 * 
 * const loading = useLoadingStore()
 * 
 * loading.show('처리 중...')
 * // ... 작업 수행
 * loading.hide()
 * ```
 */
export const useLoadingStore = create<LoadingStore>((set) => ({
  isLoading: false,
  message: '',

  show: (message = '처리 중...') => {
    set({ isLoading: true, message })
  },

  hide: () => {
    set({ isLoading: false, message: '' })
  },
}))
