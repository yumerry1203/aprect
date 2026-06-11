import { useToastStore } from '@/shared/ui/toast.store'

/**
 * Toast Hook (Wrapper)
 * stores/toast.store.ts를 사용하기 쉽게 래핑
 * 
 * ## 사용법
 * ```tsx
 * import { useToast } from '@/hooks/common/useToast'
 * 
 * const toast = useToast()
 * 
 * toast.success('저장되었습니다')
 * toast.error('오류가 발생했습니다')
 * toast.warning('주의가 필요합니다')
 * toast.info('알림 메시지')
 * ```
 */
export const useToast = useToastStore

// Re-export types
export type { Toast, ToastType } from '@/shared/ui/toast.store'
