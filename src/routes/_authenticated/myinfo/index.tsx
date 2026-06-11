import { createFileRoute } from '@tanstack/react-router'
import { MyInfoPage } from '@/features/myinfo/ui/MyInfoPage'

/**
 * 내 정보 라우트
 * /myinfo
 */
export const Route = createFileRoute('/_authenticated/myinfo/')({
  component: MyInfoPage,
})
 