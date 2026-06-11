import { createFileRoute } from '@tanstack/react-router'
import { OrgWithdrawalConfirmPage } from '@/features/myinfo/ui/OrgWithdrawalConfirmPage'
import { DetailHeader } from '@/shared/ui/DetailHeader'
import type { RouteLayoutConfig } from '@/shared/ui/AppLayout'

/**
 * 조직 탈퇴 신청 확인 라우트
 * /myinfo/settings/withdrawal/confirm
 * 
 * ARCHITECTURE: 라우트는 페이지 조합만 — OrgWithdrawalConfirmPage 컴포넌트 import
 */
export const Route = createFileRoute('/_authenticated/myinfo/settings/withdrawal/confirm')({
  component: () => (
    <>
      <DetailHeader title="조직 탈퇴 신청" />
      <OrgWithdrawalConfirmPage />
    </>
  ),
  context: (): { layout: RouteLayoutConfig } => ({
    layout: {
      type: 'detail',
      title: '조직 탈퇴 신청',
      showBottomNav: false,
    },
  }),
  validateSearch: (search: Record<string, unknown>) => {
    return {
      organizationId: (search.organizationId as string) || undefined,
    }
  },
})
