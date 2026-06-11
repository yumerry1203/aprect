import { createFileRoute } from '@tanstack/react-router'
import { AuthPageHeader } from '@/features/auth/ui/'
import { SettingPwPage } from '@/features/auth/ui/SettingPwPage'

/**
 * 회원가입 라우트
 * ARCHITECTURE: 라우트는 페이지 조합만 — SignUpPage 컴포넌트 import
 */
const SettingPw = () => {

  return (
    <div className="flex min-h-screen w-full justify-center bg-background">
      <div className="w-full max-w-[600px] min-h-screen flex flex-col">
        <AuthPageHeader title="회원가입" backTo="/" />
        <SettingPwPage />
      </div>
    </div>
  )
}
SettingPw.displayName = 'SettingPw'

export const Route = createFileRoute('/auth/SettingPw')({
  component: SettingPw,
})