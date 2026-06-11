import { createFileRoute } from '@tanstack/react-router'
import { PhoneChangePage } from '@/features/myinfo/ui/PhoneChangePage'
import { DetailHeader } from '@/shared/ui/DetailHeader'
import type { RouteLayoutConfig } from '@/shared/ui/AppLayout'

/**
 * 휴대전화번호 변경 라우트
 * /myinfo/profile/edit/phone
 * 
 * ARCHITECTURE: 라우트는 페이지 조합만 — PhoneChangePage 컴포넌트 import
 */
export const Route = createFileRoute('/_authenticated/myinfo/profile/edit/phone')({
  component: () => (
    <>
      <DetailHeader title="휴대전화번호 변경" />
      <PhoneChangePage />
    </>
  ),
  context: (): { layout: RouteLayoutConfig } => ({
    layout: {
      type: 'detail',
      title: '휴대전화번호 변경',
      showBottomNav: false,
    },
  }),
})
