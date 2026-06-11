import { Button } from '@/shared/ui/button'
import { Badge } from '@/shared/ui/badge'
import { useOrgWithdrawalPage } from '@/features/myinfo/hook/useOrgWithdrawalPage'
import { Check } from 'lucide-react'

/**
 * 조직 탈퇴 신청 페이지 컴포넌트
 */
export const OrgWithdrawalPage = () => {
  const { organizations, handleWithdrawalClick, getRoleBadgeVariant } = useOrgWithdrawalPage()

  return (
    <div className="p-24 max-w-[44rem] mx-auto space-y-40">
      {/* 상단 확인 섹션 */}
      <div className="flex flex-col items-center space-y-24">
        <div className="flex flex-col items-center space-y-16">
          {/* 체크마크 아이콘 */}
          <div className="w-32 h-32 rounded-full bg-primary-100 flex items-center justify-center">
            <Check className="w-20 h-20 text-white" />
          </div>
          {/* 안내 텍스트 */}
          <div className="text-center">
            <span className="text-title-3 text-foreground">
              탈퇴 전 <span className="text-destructive">꼭 확인해 주세요</span>
            </span>
          </div>
        </div>

        {/* 정보 박스 */}
        <div className="bg-muted rounded-lg px-24 py-16 space-y-4">
          <div className="flex items-start gap-8"> 
            <div className="w-4 h-4 rounded-full bg-gray-2 mt-8 shrink-0" />
            <span className="text-m-9 text-gray-2">
              탈퇴 신청 후에는 취소가 불가하며, 대표 관리자 승인 후 탈퇴가 완료됩니다.
            </span>
          </div>
          <div className="flex items-start gap-8">
            <div className="w-4 h-4 rounded-full bg-gray-2 mt-8 shrink-0" />
            <span className="text-m-10 text-gray-2"> 
              진행 중인 행사에 참여 중인 경우, 행사 종료 후 탈퇴 신청이 가능합니다.
            </span>
          </div>
          <div className="flex items-start gap-8">
            <div className="w-4 h-4 rounded-full bg-gray-2 mt-8 shrink-0" />
            <span className="text-m-10 text-gray-2">
              대표 관리자는 권한 위임 후 탈퇴 신청이 가능합니다.
            </span>
          </div>
        </div>
      </div>

      {/* 조직 목록 */}
      <div className="space-y-16">
        {organizations.map((org) => (
          <div
            key={org.id}
            className="bg-background rounded-[1.6rem] p-24 border border-input"
          >
            {/* 조직 정보 */}
            <div className="flex items-center justify-between mb-8">
              <div className="text-m-10 text-gray-2">{org.organizationName}</div>
              <Badge variant={getRoleBadgeVariant(org.role)}>
                {org.role}
              </Badge>
            </div>
            <div className="text-m-4 mb-24">{org.departmentName}</div>
            {/* 탈퇴 신청 버튼 */}
            <Button
              variant={org.isWithdrawalDisabled ? 'muted' : 'common'}
              size="default"
              className="w-full"
              disabled={org.isWithdrawalDisabled}
              onClick={() => handleWithdrawalClick(org.id)}
            >
              조직 탈퇴 신청
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}

OrgWithdrawalPage.displayName = "OrgWithdrawalPage"