import { useToastStore } from './toast.store'

/**
 * Toast Provider 컴포넌트
 * 전역 Toast 알림을 표시합니다.
 * 
 * App.tsx에서 한 번만 사용:
 * <ToastProvider />
 */
export const ToastProvider = () => {
  const { toasts } = useToastStore()

  return (
    <div className="fixed bottom-44 left-24 right-24 z-50 flex flex-col gap-5">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="w-full text-white rounded-lg px-32 py-12 text-center text-m-7 shadow-lg animate-in slide-in-from-bottom backdrop-blur-[2px]"
          style={{
            backgroundColor: 'rgba(26, 26, 26, 0.80)',
          }}
        >
          {toast.message}
        </div>
      ))}
    </div>
  )
}

