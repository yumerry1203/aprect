import { createFileRoute } from '@tanstack/react-router'
import { OrgWithdrawalPage } from '@/features/myinfo/ui/OrgWithdrawalPage'
import { DetailHeader } from '@/shared/ui/DetailHeader'
import type { RouteLayoutConfig } from '@/shared/ui/AppLayout'

/**
 * 조직 탈퇴 신청 라우트
 * /myinfo/settings/withdrawal
 * 
 * ARCHITECTURE: 라우트는 페이지 조합만 — OrgWithdrawalPage 컴포넌트 import
 */
export const Route = createFileRoute('/_authenticated/myinfo/settings/withdrawal/')({
  component: () => (
    <>
      <DetailHeader title="조직 탈퇴 신청" />
      <OrgWithdrawalPage />
    </>
  ),
  context: (): { layout: RouteLayoutConfig } => ({
    layout: {
      type: 'detail',
      title: '조직 탈퇴 신청',
      showBottomNav: false,
    },
  }),
})
