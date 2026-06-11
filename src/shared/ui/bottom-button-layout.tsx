import * as React from 'react'
import { cn } from '@/shared/lib/utils'

export interface BottomButtonLayoutProps {
  /** 스크롤되는 본문 영역 */
  children: React.ReactNode
  /** 하단에 고정할 버튼(또는 액션 영역). 보통 `<Button>` 또는 `form`과 연결된 submit 버튼 */
  button: React.ReactNode
  /** 루트 컨테이너에 줄 클래스 */
  className?: string
  /** 본문 영역에 줄 클래스 */
  contentClassName?: string
  /** 하단 버튼 영역에 줄 클래스 */
  buttonClassName?: string
  /** 루트 최소 높이. 기본 min-h-screen */
  minHeight?: string
}

/**
 * 본문 + 하단 고정 버튼 레이아웃
 *
 * 로그인/가입, 설정, 폼 제출 등 "스크롤 본문 + 하단 CTA" 패턴에 공통 사용.
 * 본문은 flex-1 + overflow-y-auto, 하단은 sticky로 뷰포트 하단 고정.
 *
 * @example
 * ```tsx
 * <BottomButtonLayout
 *   button={
 *     <Button type="submit" form="my-form" className="w-full">
 *       다음
 *     </Button>
 *   }
 * >
 *   <form id="my-form">...</form>
 * </BottomButtonLayout>
 * ```
 */
export const BottomButtonLayout = ({
  children,
  button,
  className,
  contentClassName,
  buttonClassName,
  minHeight = 'min-h-[calc(100vh-60px)]',
}: BottomButtonLayoutProps) => {
  return (
    <div
      className={cn('flex flex-col ', minHeight, className)}
      data-layout="bottom-button"
    >
      <main
        className={cn('flex-1 overflow-y-auto', contentClassName)}
        role="main"
      >
        {children}
      </main>

      <footer
        className={cn(
          'sticky bottom-0 z-10 shrink-0 bg-background safe-area-bottom',
          buttonClassName
        )}
        aria-label="하단 액션"
      >
        {button}
      </footer>
    </div>
  )
}
BottomButtonLayout.displayName = 'BottomButtonLayout'
