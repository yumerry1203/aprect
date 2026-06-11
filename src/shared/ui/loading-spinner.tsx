import { Loader2 } from 'lucide-react'
import { cn } from '@/shared/lib/utils'

interface LoadingSpinnerProps {
  /** 크기 */
  size?: 'sm' | 'md' | 'lg'
  /** 메시지 */
  message?: string
  /** 전체 화면 */
  fullscreen?: boolean
  /** 클래스명 */
  className?: string
}

const sizeMap = {
  sm: 'h-4 w-4',
  md: 'h-8 w-8',
  lg: 'h-12 w-12',
}

/**
 * 로딩 스피너 컴포넌트
 * 
 * 사용법:
 * <LoadingSpinner size="md" message="처리 중..." />
 * <LoadingSpinner fullscreen message="데이터를 불러오는 중..." />
 */
export const LoadingSpinner = ({
  size = 'md',
  message,
  fullscreen = false,
  className,
}: LoadingSpinnerProps) => {
  const content = (
    <div className={cn('flex flex-col items-center justify-center gap-2', className)}>
      <Loader2 className={cn('animate-spin text-primary', sizeMap[size])} />
      {message && (
        <p className="text-sm text-muted-foreground">{message}</p>
      )}
    </div>
  )

  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
        {content}
      </div>
    )
  }

  return content
}

