import { Outlet, createFileRoute } from '@tanstack/react-router'

/**
 * 행사 상세 레이아웃 라우트
 * /events/:id
 * 
 * 중첩 라우트를 위한 레이아웃 (Outlet 사용)
 * - /events/:id → $id.index.tsx (EventDetailPage)
 * - /events/:id/schedule/:scheduleId → $id.schedule.$scheduleId.tsx (EventScheduleDetailPage)
 */
export const Route = createFileRoute('/_authenticated/events/$id')({
  component: () => <Outlet />,
})
