import { createFileRoute } from '@tanstack/react-router'
import { PrivacyPolicyPage } from '@/features/myinfo/ui/PrivacyPolicyPage'
import { DetailHeader } from '@/shared/ui/DetailHeader'
import type { RouteLayoutConfig } from '@/shared/ui/AppLayout'

/**
 * 개인정보처리 방침 라우트
 * /myinfo/settings/privacy
 * 
 * ARCHITECTURE: 라우트는 페이지 조합만 — PrivacyPolicyPage 컴포넌트 import
 */
export const Route = createFileRoute('/_authenticated/myinfo/settings/privacy')({
  component: () => (
    <>
      <DetailHeader title="개인정보처리 방침" />
      <PrivacyPolicyPage />
    </>
  ),
  context: (): { layout: RouteLayoutConfig } => ({
    layout: {
      type: 'detail',
      title: '개인정보처리 방침',
      showBottomNav: false,
    },
  }),
})
