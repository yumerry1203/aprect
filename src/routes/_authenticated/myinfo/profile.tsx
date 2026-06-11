import { Outlet, createFileRoute } from '@tanstack/react-router'

/**
 * 프로필 레이아웃 라우트
 * /myinfo/profile
 * 
 * 중첩 라우트를 위한 레이아웃 (Outlet 사용)
 * - /myinfo/profile → profile.index.tsx (ProfilePage)
 * - /myinfo/profile/edit → profile.edit.tsx (ProfileEditPage)
 */
export const Route = createFileRoute('/_authenticated/myinfo/profile')({
  component: () => <Outlet />,
})
