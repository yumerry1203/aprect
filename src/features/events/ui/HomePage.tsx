import { EventScheduleDetailPage } from '@/features/events/ui/EventScheduleDetailPage'

/**
 * 인증 후 첫 페이지 (TODAY) 컴포넌트
 * 오늘 예정된 행사/일정 요약
 */
export const HomePage = () => {

  return (
    <EventScheduleDetailPage eventId="event-1" scheduleId="schedule-1" />
  )
}

HomePage.displayName = "HomePage"
