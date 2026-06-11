import { useNavigate, useLocation, useParams } from '@tanstack/react-router'
import { ChevronLeftIcon } from 'lucide-react'
import { cn } from '@/shared/lib/utils'

interface DetailHeaderProps {
  title: string
  onBack?: () => void
  className?: string
}

/**
 * 상세 페이지용 헤더 컴포넌트
 * 뒤로가기 버튼 + 타이틀
 * 
 * @example
 * ```tsx
 * <DetailHeader title="행사 상세" />
 * <DetailHeader title="상세 일정" onBack={() => customBackHandler()} />
 * ```
 */
export const DetailHeader = ({ title, onBack, className }: DetailHeaderProps) => {
  const navigate = useNavigate()
  const location = useLocation()
  const params = useParams({ strict: false })

  const handleBack = () => {
    // 커스텀 핸들러가 있으면 우선 사용
    if (onBack) {
      onBack()
      return
    } 

    const pathname = location.pathname
    const eventId = params.id as string | undefined
    const scheduleId = params.scheduleId as string | undefined

    // 4depth
    if (
      pathname.startsWith(`/events/${eventId}/schedule/${scheduleId}/`) &&
      eventId &&
      scheduleId
    ) {
      navigate({
        to: '/events/$id/schedule/$scheduleId',
        params: { id: eventId, scheduleId } as any,
      })
      return
    }

    // 3depth: /events/:id/schedule/:scheduleId → /events/:id
    if (pathname.includes('/schedule/') && eventId) {
      navigate({ 
        to: '/events/$id' as any, 
        params: { id: eventId } as any 
      })
      return
    }
    
    // 2depth: /events/:id → /events
    if (pathname.startsWith('/events/') && eventId && !pathname.includes('/schedule/')) {
      navigate({ to: '/events' })
      return
    }

    // 기본 동작: 라우터의 상위 경로로 이동
    navigate({ to: '..' })
  }

  return (
    <header 
      className={cn(
        "flex items-center fixed top-0 left-0 right-0 max-w-[600px] h-60 px-24 mx-auto bg-white z-50",
        className
      )}
      role="banner"
    >
      <div className="flex items-center gap-16">
        <button
          type="button"
          onClick={handleBack}
          className="flex"
          aria-label="뒤로가기"
        >
          <ChevronLeftIcon className="text-foreground" size={24} />
        </button>
        <h2 className="text-title-5">
          {title}
        </h2>
      </div> 
    </header>
  )
}
DetailHeader.displayName = "DetailHeader"
