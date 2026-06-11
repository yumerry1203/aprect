import { createFileRoute } from '@tanstack/react-router'
import { PasswordChangePage } from '@/features/myinfo/ui/PasswordChangePage'
import { DetailHeader } from '@/shared/ui/DetailHeader'
import type { RouteLayoutConfig } from '@/shared/ui/AppLayout'

/**
 * 비밀번호 변경 라우트
 * /myinfo/profile/password-change
 */
export const Route = createFileRoute('/_authenticated/myinfo/profile/password-change')({
  component: () => (
    <>
      <DetailHeader title="비밀번호 변경" />
      <PasswordChangePage />
    </>
  ),
  context: (): { layout: RouteLayoutConfig } => ({
    layout: {
      type: 'detail',
      title: '비밀번호 변경',
      showBottomNav: false,
    },
  }),
})
