import { Outlet, createFileRoute } from '@tanstack/react-router'

/**
 * 설정 레이아웃 라우트
 * /myinfo/settings
 * 
 * 중첩 라우트를 위한 레이아웃 (Outlet 사용)
 * - /myinfo/settings → settings.index.tsx (SettingsPage)
 * - /myinfo/settings/notifications → settings.notifications.tsx (NotificationSettingsPage)
 */
export const Route = createFileRoute('/_authenticated/myinfo/settings')({
  component: () => <Outlet />,
})
