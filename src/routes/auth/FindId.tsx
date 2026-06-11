import { createFileRoute } from '@tanstack/react-router'
import { FindIdPage } from '@/features/auth/ui/FindIdPage'
import { AuthPageHeader } from '@/features/auth/ui'

/**
 * 아이디 찾기 라우트
 * ARCHITECTURE: 라우트는 페이지 조합만 — FindIdPage 컴포넌트 import
 */

const FindId = () => {

  return (
    <div className="flex min-h-screen w-full justify-center bg-background">
      <div className="w-full max-w-[600px] min-h-screen flex flex-col">
        <AuthPageHeader title="아이디 찾기" backTo="/" />
        <FindIdPage />       
      </div>
    </div>
  )
}
FindId.displayName = 'FindId'

export const Route = createFileRoute('/auth/FindId')({
  component: FindId,
})
