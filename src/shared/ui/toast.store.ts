import { create } from 'zustand'

export type ToastType = 'success' | 'error' | 'warning' | 'info'

export interface Toast {
  id: string
  type: ToastType
  message: string
  duration?: number
}

interface ToastStore {
  toasts: Toast[]
  show: (message: string, type?: ToastType, duration?: number) => void
  success: (message: string, duration?: number) => void
  error: (message: string, duration?: number) => void
  warning: (message: string, duration?: number) => void
  info: (message: string, duration?: number) => void
  remove: (id: string) => void
  clear: () => void
}

/**
 * Toast Store
 * 
 * ## 사용법
 * ```tsx
 * import { useToastStore } from '@/stores/toast.store'
 * 
 * const toast = useToastStore()
 * 
 * toast.success('저장되었습니다')
 * toast.error('오류가 발생했습니다')
 * toast.warning('주의가 필요합니다')
 * toast.info('알림 메시지')
 * ```
 */
export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],

  show: (message, type = 'info', duration = 3000) => {
    const id = Math.random().toString(36).substring(7)
    const toast: Toast = { id, type, message, duration }

    set((state) => ({
      toasts: [...state.toasts, toast],
    }))

    if (duration) {
      setTimeout(() => {
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        }))
      }, duration)
    }
  },

  success: (message, duration) => {
    useToastStore.getState().show(message, 'success', duration)
  },

  error: (message, duration) => {
    useToastStore.getState().show(message, 'error', duration)
  },

  warning: (message, duration) => {
    useToastStore.getState().show(message, 'warning', duration)
  },

  info: (message, duration) => {
    useToastStore.getState().show(message, 'info', duration)
  },

  remove: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    }))
  },

  clear: () => {
    set({ toasts: [] })
  },
}))
