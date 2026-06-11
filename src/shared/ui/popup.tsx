import { useEffect, useCallback, useId } from 'react'
import { X } from 'lucide-react'
import { Button } from './button'
import { cn } from '@/shared/lib/utils'

export interface PopupProps {
  /**
   * 팝업 열림 상태
   */
  open: boolean
  /**
   * 팝업 상태 변경 콜백
   */
  onOpenChange: (open: boolean) => void
  /**
   * 타이틀
   */
  title?: string
  /**
   * 헤더 표시 여부
   */
  showHeader?: boolean
  /**
   * 내용
   */
  children: React.ReactNode
  /**
   * 팝업 타입
   * - default: 전체 화면 팝업 (취소/확인 버튼은 onCancel/onConfirm prop에 따라 표시)
   * - half: 하단 고정 팝업 (취소 버튼은 항상 숨김, 확인 버튼만 표시)
   */
  variant?: 'default' | 'half'
  /**
   * Footer 타입
   * - default: 기본 padding
   * - rounded-none: padding 제거
   */
  footerVariant?: 'default' | 'rounded-none'
  /**
   * 취소 버튼 텍스트
   */
  cancelText?: string
  /**
   * 확인 버튼 텍스트
   */
  confirmText?: string 
  /**
   * 취소 버튼 클릭 핸들러
   */
  onCancel?: () => void
  /**
   * 확인 버튼 클릭 핸들러
   */
  onConfirm?: () => void
  /**
   * 확인 버튼 비활성화
   */
  confirmDisabled?: boolean
  /**
   * 확인 버튼 클릭 시 팝업 닫기 여부(팝업 내 alert 등 띄울 때 유용)
   */
  closeOnConfirm?: boolean
  /**
   * 취소 버튼 숨김
   */
  hideCancel?: boolean 
  /**
   * 확인 버튼 숨김
   */
  hideConfirm?: boolean
  /**
   * 높이 (예: '500px', '60rem', '80vh' 등)
   */
  height?: string
  /**
   * 닫기 직전 실행 (X, ESC, 배경 클릭). true 반환 시에만 닫힘. 비동기 지원.
   */
  onBeforeClose?: () => boolean | Promise<boolean>
  /**
   * Close 버튼 표시 여부
   */
  showClose?: boolean
  /**
   * 그라데이션 배경
   */
  bgGradient?: boolean
}

/**
 * Popup 컴포넌트
 * 
 * 순수 Tailwind 기반 팝업 (RN 전환 고려)
 * Modal 컴포넌트 없이 독립적으로 동작
 */
export const Popup = ({
  open,
  onOpenChange,
  title,
  showHeader = true,
  children,
  variant = 'default',
  cancelText = '취소',
  confirmText = '확인',
  onCancel,
  onConfirm,
  confirmDisabled = false,
  closeOnConfirm = true,
  hideCancel = false,
  hideConfirm = false,
  footerVariant = 'default',
  height,
  showClose = true,
  bgGradient = false,
  onBeforeClose,
}: PopupProps) => {
  const isHalf = variant === 'half'
  const titleId = useId()
  const hasTitle = showHeader && !!title

  const requestClose = useCallback(async () => {
    if (onBeforeClose) {
      const allow = await Promise.resolve(onBeforeClose())
      if (!allow) return
    }
    onOpenChange(false)
  }, [onBeforeClose, onOpenChange])

  const handleClose = useCallback(() => {
    requestClose()
  }, [requestClose])

  // ESC 키로 닫기
  useEffect(() => {
    if (!open) return

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        requestClose()
      }
    }

    document.addEventListener("keydown", handleEsc)
    return () => {
      document.removeEventListener("keydown", handleEsc)
    }
  }, [open, requestClose])

  // body overflow 제어
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
    }

    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const handleCancel = useCallback(() => {
    onCancel?.()
    if (closeOnConfirm) {
      onOpenChange(false)
    }
  }, [onCancel, onOpenChange, closeOnConfirm])

  const handleConfirm = useCallback(() => {
    onConfirm?.()
    if (closeOnConfirm) {
      onOpenChange(false)
    }
  }, [onConfirm, onOpenChange, closeOnConfirm])

  const handleContentClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation()
  }, [])

  const contentStyle = isHalf && height ? { height } : undefined

  const shouldShowCancel = !isHalf && !hideCancel && !!onCancel
  const shouldShowConfirm = !hideConfirm && !!onConfirm
  const showDefaultFooter = shouldShowCancel || shouldShowConfirm

  if (!open) return null

  return (
    <>
      {/* Overlay (배경) */}
      {isHalf && (
        <div
          className="fixed inset-0 z-[997] bg-[#1A1A1A66]"
          onClick={handleClose}
          aria-hidden="true"
        />
      )}

      {/* Content */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={hasTitle ? titleId : undefined}
        className={cn(
          "fixed z-[998] bg-background shadow-lg max-w-[600px] mx-auto",
          isHalf 
            ? "left-0 right-0 bottom-0 w-full"
            : "left-1/2 top-0 -translate-x-1/2 w-full h-full",
          "p-0 flex flex-col",
          variant === 'default' ? 'rounded-none' : 'rounded-t-[1.6rem]'
        )}
        style={contentStyle}
        onClick={handleContentClick}
      >
        {/* Header */}
        {showHeader && title && (
          <div className={cn(
            "px-24 relative flex items-center gap-16",
            variant === 'default' ? "h-56" : "h-60"
          )}>
            {showClose && ( 
              <button
                type="button"
                onClick={handleClose}
                className={cn(
                  "h-24 w-24 flex-shrink-0",
                  variant === 'default' ? "order-first" : "order-last"
                )}
                aria-label="Close"
              >
                <X className="h-24 w-24" />
              </button>
            )}
            <div 
              id={titleId}
              className={cn(
                "text-left flex-1",
                variant === 'default' ? "pl-0 text-title-5" : "pl-0 text-title-6"
              )}
            >
              {title}
            </div>
          </div>
        )}

        {/* Body */}
        <div className={cn(
          "flex-1 overflow-y-auto overflow-x-hidden min-h-0",
          bgGradient && 'bg-light-gradient'
        )}>
          {children}
        </div>

        {/* Footer */}
        {showDefaultFooter && (
          <div className={cn(
            "flex flex-row justify-center items-center gap-8",
            footerVariant === 'rounded-none' ? "px-0 pt-0 pb-0" : "px-24 pt-24 pb-24"
          )}>
            {shouldShowCancel && (
              <Button
                type="button"
                variant="common"
                size="lg"
                onClick={handleCancel}
                className={cn(
                  "w-full",
                  footerVariant === 'rounded-none' ? "rounded-none" : undefined
                )}
              >
                {cancelText}
              </Button>
            )}
            {shouldShowConfirm && (
              <Button
                type="button"
                variant="default"
                size="lg"
                onClick={handleConfirm}
                disabled={confirmDisabled}
                className={cn(
                  "w-full",
                  footerVariant === 'rounded-none' ? "rounded-none" : undefined
                )}
              >
                {confirmText}
              </Button>
            )}
          </div>
        )}
      </div>
    </>
  )
}
