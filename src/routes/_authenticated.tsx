import { createFileRoute } from '@tanstack/react-router'
import { AppLayout } from '@/shared/ui/AppLayout'
import { authGuard } from '@/app/router/guards'

/**
 * 인증된 사용자 레이아웃
 * AppLayout (Header + Content + BottomNav)
 */
const AuthenticatedRoute = () => {
  return <AppLayout />
}
AuthenticatedRoute.displayName = "AuthenticatedRoute"

export const Route = createFileRoute('/_authenticated')({
  beforeLoad: authGuard,
  component: AuthenticatedRoute,
})
