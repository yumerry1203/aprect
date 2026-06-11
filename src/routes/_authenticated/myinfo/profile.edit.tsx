import { Outlet, createFileRoute } from '@tanstack/react-router'

/**
 * 프로필 수정 레이아웃 라우트
 * /myinfo/profile/edit
 * 
 * 중첩 라우트를 위한 레이아웃 (Outlet 사용)
 * - /myinfo/profile/edit → profile.edit.index.tsx (ProfileEditPage)
 * - /myinfo/profile/edit/phone → profile.edit.phone.tsx (PhoneChangePage)
 */
export const Route = createFileRoute('/_authenticated/myinfo/profile/edit')({
  component: () => <Outlet />,
})
