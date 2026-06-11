import { createFileRoute } from '@tanstack/react-router'
import { TermsPage } from '@/features/myinfo/ui/TermsPage'
import { DetailHeader } from '@/shared/ui/DetailHeader'
import type { RouteLayoutConfig } from '@/shared/ui/AppLayout'

/**
 * 서비스 이용약관 라우트
 * /myinfo/settings/terms
 * 
 * ARCHITECTURE: 라우트는 페이지 조합만 — TermsPage 컴포넌트 import
 */
export const Route = createFileRoute('/_authenticated/myinfo/settings/terms')({
  component: () => (
    <>
      <DetailHeader title="서비스 이용약관" />
      <TermsPage />
    </>
  ),
  context: (): { layout: RouteLayoutConfig } => ({
    layout: {
      type: 'detail',
      title: '서비스 이용약관',
      showBottomNav: false,
    },
  }),
})
