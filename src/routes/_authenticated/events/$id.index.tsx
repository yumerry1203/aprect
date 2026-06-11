import { createFileRoute } from '@tanstack/react-router'
import { EventDetailPage } from '@/features/events/ui/EventDetailPage'
import { useEventDetailLayoutConfig } from '@/features/events/hook/useEventDetailPage'

/**
 * 행사 상세 라우트
 * /events/:id
 * 
 * 2depth 페이지이므로 context에 layout 설정을 추가합니다.
 * ARCHITECTURE: 라우트는 페이지 조합만 — EventDetailPage 컴포넌트 import
 */
export const Route = createFileRoute('/_authenticated/events/$id/')({
  component: () => {
    const { id } = Route.useParams()
    return <EventDetailPage id={id} />
  },
  context: ({ params }) => useEventDetailLayoutConfig(params.id)
}) 