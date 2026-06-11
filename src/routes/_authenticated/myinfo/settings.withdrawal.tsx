import { Outlet, createFileRoute } from '@tanstack/react-router'

/**
 * 조직 탈퇴 신청 레이아웃 라우트
 * /myinfo/settings/withdrawal
 * 
 * 중첩 라우트를 위한 레이아웃 (Outlet 사용)
 * - /myinfo/settings/withdrawal → settings.withdrawal.index.tsx (OrgWithdrawalPage)
 * - /myinfo/settings/withdrawal/confirm → settings.withdrawal.confirm.tsx (OrgWithdrawalConfirmPage)
 */
export const Route = createFileRoute('/_authenticated/myinfo/settings/withdrawal')({
  component: () => <Outlet />,
})
