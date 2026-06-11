import { Link } from '@tanstack/react-router'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs'
import { cn } from '@/shared/lib/utils'
import type { Event, EventStatus } from '@/features/events/model/eventDetail.type'
import { Badge } from '@/shared/ui/badge'
import { Button, buttonVariants } from '@/shared/ui/button'
import { useEventListPage } from '../hook/useEventListPage'
import { useEventDetail } from '@/features/events/hook/useEventDetailPage'

// ---------------------------------------------------------------------------
// 상수
// ---------------------------------------------------------------------------

const EVENT_STATUS_BADGE: Partial<Record<EventStatus, { label: string; variant: React.ComponentProps<typeof Badge>['variant'] }>> = {
  '종료': { label: '종료', variant: 'disabled' },
  '취소': { label: '취소', variant: 'disabled' },
}

// ---------------------------------------------------------------------------
// 서브 컴포넌트
// ---------------------------------------------------------------------------

const EventInfoField = ({
  icon,
  value,
  className,
}: {
  icon: string
  value: string
  className?: string
}) => (
  <div className="flex items-center gap-8">
    <img src={`/images/icons/icon_${icon}.svg`} alt="" />
    <div className={cn('text-m-8 text-gray-2', className)}>{value}</div>
  </div>
)

const EventListItem = ({ event }: { event: Event }) => {
  const badge = EVENT_STATUS_BADGE[event.status]
  const { navigateToScheduleDetail } = useEventDetail(event.id)

  return (
    <div className="p-24 border border-line rounded-[20px] shadow-[0_2px_8px_0_rgba(0,0,0,0.12)]">
      {badge && <Badge variant={badge.variant} className="mb-8">{badge.label}</Badge>}
      <div className="text-m-4 mb-8 line-clamp-2">{event.name}</div>
      <div className="space-y-4">
        <EventInfoField icon="time" value={event.schedule} />
        <EventInfoField icon="location" value={event.location} />
      </div>
      {!badge && (
        <div className="flex gap-8 mt-16">
          <Link
            to="/events/$id"
            params={{ id: event.id }}
            className={cn(buttonVariants({ variant: 'muted' }), 'flex-1 flex items-center justify-center')}
          >
            상세보기
          </Link>
          <Button 
            variant="muted" 
            className="flex-1"
            onClick={() => navigateToScheduleDetail(event.id)}
          >
            일정보기
          </Button>
        </div>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// EventListPage
// ---------------------------------------------------------------------------

const EventListPage = () => {
  const { preparedEvents, inProgressEvents, endedEvents } = useEventListPage()

  return (
    <div className="pt-8 pb-[124px] px-24">
      <Tabs defaultValue="started">
        <div className="sticky top-60 z-10 bg-white">
          <TabsList>
            <TabsTrigger value="started">준비중</TabsTrigger>
            <TabsTrigger value="inProgress">진행 중</TabsTrigger>
            <TabsTrigger value="end">종료 · 취소</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="started" className="pt-24 space-y-16">
          {preparedEvents.map((event) => (
            <EventListItem key={event.id} event={event} />
          ))}
        </TabsContent>

        <TabsContent value="inProgress" className="pt-24 space-y-16">
          {inProgressEvents.map((event) => (
            <EventListItem key={event.id} event={event} />
          ))}
        </TabsContent>

        <TabsContent value="end" className="pt-24 space-y-16">
          {endedEvents.map((event) => (
            <EventListItem key={event.id} event={event} />
          ))}
        </TabsContent>
      </Tabs>
    </div>
  )
}

EventListPage.displayName = 'EventListPage'

export { EventListPage }
