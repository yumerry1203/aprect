import { createFileRoute } from '@tanstack/react-router'
import { AuthPageHeader } from '@/features/auth/ui'
import { FindPwPage } from '@/features/auth/ui/FindPwPage'

/**
 * 비밀번호 찾기 라우트
 * ARCHITECTURE: 라우트는 페이지 조합만 — FindPwPage 컴포넌트 import
 */
const FindPw = () => {

  return (
    <div className="flex min-h-screen w-full justify-center bg-background">
      <div className="w-full max-w-[600px] min-h-screen flex flex-col">
        <AuthPageHeader title="비밀번호 재설정" backTo="/" />
        <FindPwPage />       
      </div>
    </div>
  )
}
FindPw.displayName = 'FindPw'

export const Route = createFileRoute('/auth/FindPw')({
  component: FindPw,
})
