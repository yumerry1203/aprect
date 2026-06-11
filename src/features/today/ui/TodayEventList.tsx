import { EventCard } from "@/features/events/ui/EventCard"
import { useEventListPage } from "@/features/events/hook/useEventListPage"

export const TodayEventList = () => {
  const { inProgressEvents } = useEventListPage()

  return (
    <div className="space-y-16 mt-32">
      {inProgressEvents.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  )
}

TodayEventList.displayName = 'TodayEventList'