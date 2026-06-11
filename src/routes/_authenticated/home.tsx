import { createFileRoute } from '@tanstack/react-router'
import { HomePage } from '@/features/today/ui/HomePage'
import type { RouteLayoutConfig } from '@/shared/ui/AppLayout'
/**
 * 인증 후 첫 페이지 (TODAY) 라우트
 * ARCHITECTURE: 라우트는 페이지 조합만 — HomePage 컴포넌트 import
*/
export const Route = createFileRoute('/_authenticated/home')({
  component: HomePage,
  /* context: (): { layout: RouteLayoutConfig } => ({
    layout: {
      type: 'detail',
      title: '2025 썸머 페스티벌',
      showBottomNav: true,      
    },
  }), */
})
