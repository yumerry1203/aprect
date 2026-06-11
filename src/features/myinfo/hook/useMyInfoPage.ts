import { useNavigate } from '@tanstack/react-router'
import { useAlertStore } from '@/shared/ui/alert.store'
import { useToastStore } from '@/shared/ui/toast.store'
import type { BadgeVariant } from '@/shared/ui/badge'

/**
 * 조직 역할 타입
 */
export type OrganizationRole = '대표관리자' | '관리자' | '운영파트너' | '일반'

/**
 * 내 정보 타입 (평탄화)
 */
export interface MyInfo {
  userName: string
  userEmail: string
  organizationName: string
  organizationRole: OrganizationRole
  eventInvited: number
  eventParticipated: number
  eventAbsent: number
}

/**
 * 내 정보 페이지 상태 관리 hook
 */
export const useMyInfoPage = () => {
  const navigate = useNavigate()
  const { showConfirm } = useAlertStore()
  const toast = useToastStore()

  /**
   * 프로필 조회 핸들러
   */
  const handleProfileClick = () => {
    navigate({ to: '/myinfo/profile' })
  }

  /**
   * 조직 변경 핸들러
   */
  const handleOrgChangeClick = () => {
    navigate({ to: '/myinfo/org-change' })
  }

  /**
   * 로그아웃 핸들러
   */
  const handleLogoutClick = async () => {
    const confirmed = await showConfirm({
      title: '로그아웃 하시겠습니까?',
      confirmText: '예',
      cancelText: '아니요',
    })

    if (confirmed) {
      // TODO: 로그아웃 API 호출 및 인증 상태 초기화
      toast.success('로그아웃 되었습니다.')
      navigate({ to: '/' })
    }
  }

  /**
   * 역할에 따른 Badge variant 반환
   */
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

  // TODO: API로 실제 데이터 가져오기
  const myInfo: MyInfo = {
    userName: '홍길동',
    userEmail: 'rlfehd7989@gmail.com',
    organizationName: '메리츠화재',
    organizationRole: '관리자', 
    eventInvited: 22,
    eventParticipated: 17,
    eventAbsent: 5,
  }

  return {
    myInfo, 
    handleProfileClick,
    handleOrgChangeClick,
    handleLogoutClick,
    getRoleBadgeVariant,
  }
}
