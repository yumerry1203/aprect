import { createFileRoute } from '@tanstack/react-router'
import { SelectIdForm } from '@/features/auth/ui/SelectIdForm'
import { AuthPageHeader } from '@/features/auth/ui'

/**
 * 아이디 선택 라우트
 * ARCHITECTURE: 라우트는 페이지 조합만 — SelectIcForm 컴포넌트 import
 */

const SelectId = () => {
  return (
    <div className="flex min-h-screen w-full justify-center bg-background">
      <div className="w-full max-w-[440px] min-h-screen flex flex-col">
        <AuthPageHeader title="아이디 찾기" backTo="/auth/FindId" />
        <SelectIdForm />
      </div>
    </div>
  )
}
SelectId.displayName = 'SelectId'

export const Route = createFileRoute('/auth/SelectId')({
  component: SelectId,
})
