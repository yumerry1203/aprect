import { createFileRoute } from '@tanstack/react-router'
import { NotificationSettingsPage } from '@/features/myinfo/ui/NotificationSettingsPage'
import { DetailHeader } from '@/shared/ui/DetailHeader'
import type { RouteLayoutConfig } from '@/shared/ui/AppLayout'

/**
 * 알림설정 라우트
 * /myinfo/settings/notifications
 * 
 * ARCHITECTURE: 라우트는 페이지 조합만 — NotificationSettingsPage 컴포넌트 import
 */
export const Route = createFileRoute('/_authenticated/myinfo/settings/notifications')({
  component: () => (
    <>
      <DetailHeader title="알림 설정" />
      <NotificationSettingsPage />
    </>
  ),
  context: (): { layout: RouteLayoutConfig } => ({
    layout: {
      type: 'detail',
      title: '알림 설정',
      showBottomNav: false,
    },
  }),
})
 