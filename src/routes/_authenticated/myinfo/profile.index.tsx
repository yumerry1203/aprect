import { createFileRoute } from '@tanstack/react-router'
import { ProfilePage } from '@/features/myinfo/ui/ProfilePage'
import { DetailHeader } from '@/shared/ui/DetailHeader'

/**
 * 프로필 조회 라우트
 * /myinfo/profile
 * 
 * ARCHITECTURE: 라우트는 페이지 조합만 — ProfilePage 컴포넌트 import
 */
export const Route = createFileRoute('/_authenticated/myinfo/profile/')({
  component: () => (
    <>
      <DetailHeader title="프로필" />
      <ProfilePage />
    </>
  ),
})
