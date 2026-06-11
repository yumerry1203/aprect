import { createFileRoute } from '@tanstack/react-router'
import { OptionListPage } from '@/features/events/ui/OptionListPage'
import type { RouteLayoutConfig } from '@/shared/ui/AppLayout'

export const Route = createFileRoute(
  '/_authenticated/events/$id/schedule/$scheduleId/option'
)({
  component: () => {
    return (
      <OptionListPage
        eventId={Route.useParams().id}
        scheduleId={Route.useParams().scheduleId}
      />
    )
  },
  context: (): { layout: RouteLayoutConfig } => ({
    layout: {
      type: 'detail',
      title: '옵션일정 보기',
      showBottomNav: true,
    },
  }),
})