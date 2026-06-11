import { createFileRoute } from '@tanstack/react-router'
import { AuthPageHeader, InviteEmailForm } from '@/features/auth/ui'
import { useInviteEmail } from '@/features/auth/model/useInviteEmail'

/**
 * 초대 이메일 인증 페이지
 * ARCHITECTURE: 라우트는 페이지 조합만 — useInviteEmail 훅 + 레이아웃 + AuthPageHeader + InviteEmailForm
 */
const InviteEmailPage = () => {
  const { handleSubmit, isSubmitting } = useInviteEmail()

  return (
    <div className="flex min-h-screen w-full justify-center bg-background">
      <div className="w-full max-w-[600px] min-h-screen flex flex-col">
        <AuthPageHeader title="초대 이메일 인증" backTo="/" />
        <InviteEmailForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
      </div>
    </div>
  )
}
InviteEmailPage.displayName = 'InviteEmailPage'

export const Route = createFileRoute('/auth/InviteEmail')({
  component: InviteEmailPage,
})
