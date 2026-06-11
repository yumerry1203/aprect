import { create } from 'zustand'
import type { ReactNode } from 'react'

export interface AlertOptions {
  title?: ReactNode
  description?: ReactNode
  confirmText?: string
  cancelText?: string
  variant?: 'default' | 'secondary' | 'outline' | 'common' | 'ghost'
}

interface AlertState extends AlertOptions {
  open: boolean
  resolve?: (value: boolean) => void
}

interface AlertStore {
  state: AlertState
  showConfirm: (options: AlertOptions) => Promise<boolean>
  showAlert: (message: string, title?: string, variant?: AlertOptions['variant']) => Promise<void>
  handleConfirm: () => void
  handleCancel: () => void
  handleOpenChange: (open: boolean) => void
}

/**
 * Alert Dialog Store
 * 
 * ## 특징
 * - window.confirm()과 window.alert()를 통합한 React 버전
 * - Promise 기반 비동기 API
 * - 동시 호출 방지 (직렬화)
 * - 전역 Provider로 관리
 * 
 * ## 사용법
 * ```tsx
 * import { useAlertStore } from '@/stores/alert.store'
 * 
 * const { showConfirm, showAlert } = useAlertStore()
 * 
 * // 확인 필요 (취소 가능)
 * const ok = await showConfirm({
 *   title: '삭제 확인',
 *   description: '정말 삭제하시겠습니까?',
 *   confirmText: '삭제',
 *   cancelText: '취소',
 * })
 * 
 * // 단순 알림 (확인만)
 * await showAlert('저장되었습니다')
 * ```
 */
export const useAlertStore = create<AlertStore>((set, get) => {
  let pendingRef = false

  return {
    state: {
      open: false,
    },

    showConfirm: (options: AlertOptions): Promise<boolean> => {
      // 동시 호출 방지
      if (pendingRef) {
        return Promise.resolve(false)
      }

      return new Promise((resolve) => {
        pendingRef = true
        set({
          state: {
            open: true,
            ...options,
            resolve,
          },
        })
      })
    },

    showAlert: (
      message: string,
      title?: string,
      variant: AlertOptions['variant'] = 'default'
    ): Promise<void> => {
      // 동시 호출 방지
      if (pendingRef) {
        return Promise.resolve()
      }

      return new Promise<void>((resolve) => {
        pendingRef = true
        set({
          state: {
            open: true,
            title: title || '',
            description: message, // 문자열 그대로 저장, ConfirmDialog에서 whitespace-pre-line으로 줄바꿈 표시
            confirmText: '확인',
            cancelText: '', // 취소 버튼 숨김
            variant,
            resolve: () => {
              resolve()
            },
          },
        })
      })
    },

    handleConfirm: () => {
      const { state } = get()
      const resolve = state.resolve
      // resolve 호출 전에 state 정리 (메모리 누수 방지)
      set({
        state: {
          open: false,
        },
      })
      pendingRef = false
      // resolve 호출 (Promise 완료)
      if (resolve) {
        resolve(true)
      }
    },

    handleCancel: () => {
      const { state } = get()
      const resolve = state.resolve
      // resolve 호출 전에 state 정리 (메모리 누수 방지)
      set({
        state: {
          open: false,
        },
      })
      pendingRef = false
      // resolve 호출 (Promise 완료)
      if (resolve) {
        resolve(false)
      }
    },

    handleOpenChange: (open: boolean) => {
      if (!open) {
        const { state } = get()
        const resolve = state.resolve
        // resolve 호출 전에 state 정리 (메모리 누수 방지)
        set({
          state: {
            open: false,
          },
        })
        pendingRef = false
        // resolve 호출 (Promise 완료)
        if (resolve) {
          resolve(false)
        }
      }
      // open: true는 외부에서 직접 제어하지 않음 (showConfirm/showAlert에서만)
    },
  }
})
