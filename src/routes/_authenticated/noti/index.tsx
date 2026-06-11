import { createFileRoute } from '@tanstack/react-router'
import { NotiPage } from '@/features/noti/ui/NotiPage'

/**
 * 알림 라우트
 * /noti
 *
 * ARCHITECTURE: 라우트는 페이지 조합만 — NotiPage 컴포넌트 import
 */
export const Route = createFileRoute('/_authenticated/noti/')({
  component: NotiPage,
})
