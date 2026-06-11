import type { RouteLayoutConfig } from '@/shared/ui/AppLayout'

/**
 * EventScheduleDetailPage의 layout config를 반환하는 hook
 */
export const useEventScheduleDetailLayoutConfig = (): { layout: RouteLayoutConfig } => {
  return {
    layout: {
      type: 'detail',
      title: '상세 일정 보기',
      showBottomNav: true,
    }
  }
}
