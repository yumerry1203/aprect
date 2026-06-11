import { createFileRoute } from '@tanstack/react-router'
import { EventListPage } from '@/features/events/ui/EventListPage'

/**
 * 행사 목록 라우트
 * /events
 * components/event/EventListPage 를 import하여 사용
 */
export const Route = createFileRoute('/_authenticated/events/')({
  component: EventListPage,
})
