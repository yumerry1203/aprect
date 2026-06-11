import { useEffect, useCallback, useId } from 'react'
import { useAlertStore } from './alert.store'
import { Button } from './button'
import { cn } from '@/shared/lib/utils'

/**
 * 전역 Alert 다이얼로그 Provider
 */
export const AlertProvider = () => {
  const { state, handleConfirm, handleCancel, handleOpenChange } = useAlertStore()
  const titleId = useId()
  const hasTitle = !!state.title

  // ESC 키로 닫기
  useEffect(() => {
    if (!state.open) return

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleOpenChange(false)
      }
    }

    document.addEventListener("keydown", handleEsc)
    return () => {
      document.removeEventListener("keydown", handleEsc)
    }
  }, [state.open, handleOpenChange])

  // body overflow 제어
  useEffect(() => {
    if (state.open) {
      document.body.style.overflow = "hidden"
    }

    return () => {
      document.body.style.overflow = ""
    }
  }, [state.open])

  const handleConfirmClick = useCallback(async () => {
    await handleConfirm()
  }, [handleConfirm])

  const handleCancelClick = useCallback(() => {
    handleCancel()
  }, [handleCancel])

  const handleOverlayClick = useCallback(() => {
    handleOpenChange(false)
  }, [handleOpenChange])

  const handleContentClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation()
  }, [])

  if (!state.open) return null

  return (
    <div
      className="fixed inset-0 z-[998] bg-[#1A1A1A66] px-24 flex items-center justify-center"
      onClick={handleOverlayClick}
      aria-hidden="true"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={hasTitle ? titleId : undefined}
        className={cn(
          "relative z-[999] bg-background shadow-lg",
          "w-full rounded-[1.6rem] flex flex-col"
        )}
        onClick={handleContentClick}
      >
        <div className="flex flex-col space-y-8 text-center p-24 pb-0">
          {state.title && (
            <h2
              id={titleId}
              className="text-m-4 text-foreground"
            >
              {typeof state.title === 'string' ? (
                state.title.split('\n').map((line, index, array) => (
                  <span key={index}>
                    {line}
                    {index < array.length - 1 && <br />}
                  </span>
                ))
              ) : (
                state.title
              )}
            </h2>
          )}
          {state.description != null && (
            <p className="text-m-8 text-gray-2">
              {typeof state.description === 'string' ? (
                state.description.split('\n').map((line, index, array) => (
                  <span key={index}>
                    {line}
                    {index < array.length - 1 && <br />}
                  </span>
                ))
              ) : (
                state.description
              )}
            </p>
          )}
        </div>

        <div className={cn(
          "flex flex-row gap-8 pt-24 pb-20 px-20",
          state.cancelText ? "w-full justify-center" : "justify-center"
        )}>
          {state.cancelText && (
            <Button
              type="button"
              variant="outline"
              onClick={handleCancelClick}
              className="w-[50%] flex-1 h-48 rounded-lg border border-gray-1 bg-white text-foreground text-m-6"
            >
              {state.cancelText}
            </Button>
          )}
          <Button
            type="button"
            variant={state.variant || 'default'}
            size="lg"
            onClick={handleConfirmClick}
            className={cn(
              state.cancelText ? 'w-[50%] flex-1' : 'w-auto flex-1',
              'h-48 rounded-lg text-m-6'
            )}
          >
            {state.confirmText || '확인'}
          </Button>
        </div>
      </div>
    </div>
  )
}

AlertProvider.displayName = "AlertProvider"
