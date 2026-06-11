import { createFileRoute } from '@tanstack/react-router'
import { ProfileEditPage } from '@/features/myinfo/ui/ProfileEditPage'
import { DetailHeader } from '@/shared/ui/DetailHeader'
import type { RouteLayoutConfig } from '@/shared/ui/AppLayout'

/**
 * 프로필 수정 라우트
 * /myinfo/profile/edit
 * 
 * ARCHITECTURE: 라우트는 페이지 조합만 — ProfileEditPage 컴포넌트 import
 */
export const Route = createFileRoute('/_authenticated/myinfo/profile/edit/')({
  component: () => (
    <>
      <DetailHeader title="프로필 수정" />
      <ProfileEditPage />
    </>
  ),
  context: (): { layout: RouteLayoutConfig } => ({
    layout: {
      type: 'detail',
      title: '프로필 수정',
      showBottomNav: false,
    },
  }),
}) 
