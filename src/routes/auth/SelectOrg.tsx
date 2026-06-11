import { createFileRoute } from "@tanstack/react-router"
import { AuthPageHeader } from '@/features/auth/ui'
import { SelectOrgPage } from '@/features/auth/ui/SelectOrgPage'

/**
 * 조직 선택 페이지
 */
const SelectOrg = () => {
  return (
    <div className="flex min-h-screen w-full justify-center bg-background">
      <div className="w-full max-w-[600px] min-h-screen flex flex-col">
        <AuthPageHeader title="조직 선택" backTo="/" />
        <SelectOrgPage />       
      </div>
    </div>
  )
}
SelectOrg.displayName = "SelectOrg"

export const Route = createFileRoute('/auth/SelectOrg')({
  component: SelectOrg,
})
