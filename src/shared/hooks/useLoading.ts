import { useLoadingStore } from '@/shared/ui/loading.store'

/**
 * Loading Hook (Wrapper)
 * stores/loading.store.ts를 사용하기 쉽게 래핑
 * 
 * ## 사용법
 * ```tsx
 * import { useLoading } from '@/hooks/common/useLoading'
 * 
 * const loading = useLoading()
 * 
 * loading.show('처리 중...')
 * // ... 작업 수행
 * loading.hide()
 * ```
 */
export const useLoading = useLoadingStore
