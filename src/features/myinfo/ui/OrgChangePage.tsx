import { Button } from '@/shared/ui/button'
import { Badge } from '@/shared/ui/badge'
import { useOrgChangePage } from '@/features/myinfo/hook/useOrgChangePage'

/**
 * 조직 변경 페이지 컴포넌트
 */
export const OrgChangePage = () => {
  const { organizations, handleChangeClick, getRoleBadgeVariant } = useOrgChangePage()

  return (
    <div className="p-24 pt-4 max-w-[44rem] mx-auto space-y-24">
      <div className="text-m-8 text-gray-2">
        조직을 변경하시면 선택한 조직의 행사 화면으로 이동합니다.
      </div>

      <div className="space-y-16">
        {organizations.map((org) => (
          <div
            key={org.id}
            className={`bg-background rounded-[1.6rem] ${
              org.isCurrentOrganization
                ? 'border-2 border-primary-gradient p-[calc(2.4rem-2px)]'
                : 'border border-input p-24'
            }`}
          >
            <div className="flex items -center justify-between mb-8">
              <div className="text-m-10 text-gray-2">{org.organizationName}</div>
              <Badge variant={getRoleBadgeVariant(org.role)}>
                {org.role}
              </Badge>
            </div>
            <div className="text-m-4 mb-24">{org.departmentName}</div>
            <Button
              variant={org.isCurrentOrganization ? 'muted' : 'common'}
              size="default"
              className="w-full"
              disabled={org.isCurrentOrganization}
              onClick={() => handleChangeClick(org.id)}
            >
              변경하기
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}

OrgChangePage.displayName = "OrgChangePage"
