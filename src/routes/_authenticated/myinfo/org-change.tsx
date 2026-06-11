import { createFileRoute } from '@tanstack/react-router'
import { OrgChangePage } from '@/features/myinfo/ui/OrgChangePage'
import { DetailHeader } from '@/shared/ui/DetailHeader'
import type { RouteLayoutConfig } from '@/shared/ui/AppLayout'

/**
 * 조직변경 라우트
 * /myinfo/org-change
 * 
 * ARCHITECTURE: 라우트는 페이지 조합만 — OrgChangePage 컴포넌트 import
 */
export const Route = createFileRoute('/_authenticated/myinfo/org-change')({
  component: () => (
    <>
      <DetailHeader title="조직변경" />
      <OrgChangePage />
    </>
  ),
  context: (): { layout: RouteLayoutConfig } => ({
    layout: {
      type: 'detail',
      title: '조직변경',
      showBottomNav: false,
    },
  }),
})
