import { useNavigate } from '@tanstack/react-router'
import type { BadgeVariant } from '@/shared/ui/badge'

/**
 * 조직 역할 타입
 */
export type OrganizationRole = '대표관리자' | '관리자' | '운영파트너' | '일반'

/**
 * 조직 정보 타입
 */
export interface Organization {
  id: string
  organizationName: string
  departmentName: string
  role: OrganizationRole
  isWithdrawalDisabled: boolean // 대표관리자는 true
}

/**
 * 조직 탈퇴 신청 페이지 상태 관리 hook
 */
export const useOrgWithdrawalPage = () => {
  const navigate = useNavigate()

  // 목업 데이터
  const organizations: Organization[] = [
    {
      id: '1',
      organizationName: '삼성운용자산',
      departmentName: '삼성보험설계부',
      role: '대표관리자',
      isWithdrawalDisabled: true,
    },
    {
      id: '2',
      organizationName: '메리츠화재',
      departmentName: '강북창구',
      role: '관리자',
      isWithdrawalDisabled: false,
    },
    {
      id: '3',
      organizationName: '메리츠화재',
      departmentName: '수원창구',
      role: '운영파트너',
      isWithdrawalDisabled: false,
    },
    {
      id: '4',
      organizationName: '메리츠화재',
      departmentName: '수원창구',
      role: '일반',
      isWithdrawalDisabled: false,
    },
  ]

  const handleWithdrawalClick = (organizationId: string) => { 
    // TODO: 탈퇴 신청 확인 페이지로 이동 (라우트 생성 필요)
    navigate({
      to: '/myinfo/settings/withdrawal/confirm' as any,
      search: { organizationId } as any,
    })
  }

  const getRoleBadgeVariant = (role: OrganizationRole): BadgeVariant => {
    switch (role) {
      case '대표관리자':
        return 'primary'
      case '관리자':
        return 'primary-light'
      case '운영파트너':
        return 'blueLight'
      case '일반':
        return 'default'
      default:
        return 'default'
    }
  }

  return {
    organizations,
    handleWithdrawalClick,
    getRoleBadgeVariant,
  }
}
