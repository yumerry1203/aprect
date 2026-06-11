import { createFileRoute } from '@tanstack/react-router'
import { SettingsPage } from '@/features/myinfo/ui/SettingsPage'
import { DetailHeader } from '@/shared/ui/DetailHeader'
import type { RouteLayoutConfig } from '@/shared/ui/AppLayout'

/**
 * 설정 라우트
 * /myinfo/settings
 * 
 * ARCHITECTURE: 라우트는 페이지 조합만 — SettingsPage 컴포넌트 import
 */
export const Route = createFileRoute('/_authenticated/myinfo/settings/')({
  component: () => (
    <>
      <DetailHeader title="설정" />
      <SettingsPage />
    </>
  ),
  context: (): { layout: RouteLayoutConfig } => ({
    layout: {
      type: 'detail',
      title: '설정',
      showBottomNav: false,
    },
  }),
})
