import { useNavigate } from '@tanstack/react-router'
import type { BadgeVariant } from '@/shared/ui/badge'
import type { OrganizationRole } from './useOrgWithdrawalPage'

/**
 * 조직 정보 타입 (조직 변경용)
 */
export interface OrganizationForChange {
  id: string
  organizationName: string
  departmentName: string
  role: OrganizationRole
  isCurrentOrganization: boolean
}

/**
 * 조직 변경 페이지 상태 관리 hook
 */
export const useOrgChangePage = () => {
  const navigate = useNavigate()

  // 목업 데이터
  const organizations: OrganizationForChange[] = [
    {
      id: '1',
      organizationName: '삼성운용자산', 
      departmentName: '삼성보험설계부',
      role: '대표관리자',
      isCurrentOrganization: true,
    },
    {
      id: '2',
      organizationName: '삼성운용자산',
      departmentName: '삼성보험설계부',
      role: '관리자',
      isCurrentOrganization: false,
    },
    {
      id: '3',
      organizationName: '삼성운용자산',
      departmentName: '삼성보험설계부',
      role: '운영파트너',
      isCurrentOrganization: false,
    },
    {
      id: '4',
      organizationName: '삼성운용자산',
      departmentName: '삼성보험설계부',
      role: '일반',
      isCurrentOrganization: false,
    },
  ]

  const handleChangeClick = (organizationId: string) => {
    // TODO: 조직 변경 API 호출
    console.log('조직 변경:', organizationId)
    navigate({ to: '/myinfo' })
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
    handleChangeClick,
    getRoleBadgeVariant,
  }
}
