import { createFileRoute } from '@tanstack/react-router'
import { EventScheduleDetailPage } from '@/features/events/ui/EventScheduleDetailPage'
import { useEventScheduleDetailLayoutConfig } from '@/features/events/hook/useEventScheduleDetailPage'
/**
 * 상세 일정 보기 라우트
 * /events/:id/schedule/:scheduleId
 * 
 * 3depth 페이지이므로 context에 layout 설정을 추가합니다.
 * ARCHITECTURE: 라우트는 페이지 조합만 — EventScheduleDetailPage 컴포넌트 import
 */
export const Route = createFileRoute(
  '/_authenticated/events/$id/schedule/$scheduleId/',
)({
  component: () => {
    const { id, scheduleId } = Route.useParams()
    return <EventScheduleDetailPage eventId={id} scheduleId={scheduleId} />
  },
context: () => useEventScheduleDetailLayoutConfig()
})
