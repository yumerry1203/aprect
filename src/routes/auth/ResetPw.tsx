import { createFileRoute } from "@tanstack/react-router"
import { AuthPageHeader } from '@/features/auth/ui'
import { ResetPwPage } from '@/features/auth/ui/ResetPwPage'


/**
 * 비밀번호 재설정 페이지
 */
const ResetPw = () => {
  return (
    <div className="flex min-h-screen w-full justify-center bg-background">
      <div className="w-full max-w-[440px] min-h-screen flex flex-col">
        <AuthPageHeader title="비밀번호 재설정" backTo="/" />
        <ResetPwPage />       
      </div>
    </div>
  )
}
ResetPw.displayName = "ResetPw"

export const Route = createFileRoute('/auth/ResetPw')({
  component: ResetPw,
})
