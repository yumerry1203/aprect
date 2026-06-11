import { QueryClient } from '@tanstack/react-query'

/**
 * React Query 클라이언트 설정
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // 5분간 캐시 유지
      staleTime: 5 * 60 * 1000,
      // 10분간 가비지 컬렉션 유예
      gcTime: 10 * 60 * 1000,
      // 에러 시 재시도 1회
      retry: 1,
      // 윈도우 포커스 시 자동 리페치 비활성화
      refetchOnWindowFocus: false,
      // 네트워크 재연결 시 자동 리페치
      refetchOnReconnect: true,
    },
    mutations: {
      // 에러 시 재시도 안 함
      retry: false,
    },
  },
})
