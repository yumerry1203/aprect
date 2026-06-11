import { createFileRoute } from '@tanstack/react-router'
import { ScheduleDetailPage } from '@/features/events/ui/ScheduleDetailPage'
import type { RouteLayoutConfig } from '@/shared/ui/AppLayout'

export const Route = createFileRoute(
  '/_authenticated/events/$id/schedule/$scheduleId/detail/$detailId'
)({
  component: () => {
    const { id, scheduleId, detailId } = Route.useParams()

    return (
      <ScheduleDetailPage
        eventId={id}
        scheduleId={scheduleId}
        detailId={detailId}
      />
    )
  },
  context: (): { layout: RouteLayoutConfig } => ({
    layout: {
      type: 'detail',
      title: '상세 일정 보기',
      showBottomNav: true,
    },
  }),
})