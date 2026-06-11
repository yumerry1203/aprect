import { useState } from 'react'
import { useNavigate, useSearch } from '@tanstack/react-router'
import { useAlertStore } from '@/shared/ui/alert.store'
import type { Organization } from './useOrgWithdrawalPage'

/**
 * 유의사항 항목 타입
 */
export interface NoticeItem {
  number: number
  title: string
  description: string
}

/**
 * 목업 조직 데이터 (TODO: API로 교체 필요)
 */
const MOCK_ORGANIZATIONS: Organization[] = [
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

/**
 * 유의사항 목록
 */
const NOTICES: NoticeItem[] = [
  {
    number: 1,
    title: '관리자 승인 후 탈퇴 처리',
    description: '탈퇴는 즉시 완료되지 않고, 조직 대표 또는 관리자 승인 이후 최종 처리됩니다.',
  },
  {
    number: 2,
    title: '탈퇴 신청 후 취소 불가',
    description: '탈퇴 요청이 접수되면 스스로 탈퇴 철회가 불가하며 관리자에게 별도로 탈퇴 철회를 요청하셔야 합니다. 탈퇴완료 후에는 계정 복구가 불가합니다.',
  },
  {
    number: 3,
    title: '탈퇴 완료 시 조직 정보에 접근 불가',
    description: '탈퇴가 승인되면 기존에 초대받은 행사 정보 조회와 알림 조회 등 모든 기능 이용이 제한됩니다.',
  },
  {
    number: 4,
    title: '다른 조직 계정에는 영향 없음',
    description: '여러 조직에 가입된 경우, 탈퇴한 조직만 적용되며 다른 조직 이용에는 변화가 없습니다.',
  },
  {
    number: 5,
    title: '재가입은 관리자의 초대 필요',
    description: '동일 조직에 다시 참여하려면 조직 관리자의 초대가 필요합니다.',
  },
]

/**
 * 조직 탈퇴 신청 확인 페이지 상태 관리 hook
 */
export const useOrgWithdrawalConfirmPage = () => {
  const [isAgreed, setIsAgreed] = useState(false)
  const navigate = useNavigate()
  const { showConfirm, showAlert } = useAlertStore()

  const search = useSearch({ strict: false }) as { organizationId?: string }
  const organizationId = search.organizationId

  /**
   * 조직 정보 조회 (TODO: API로 교체 필요)
   */
  const getOrganization = (id: string | undefined): Organization | null => {
    return MOCK_ORGANIZATIONS.find((org) => org.id === id) || null
  }

  /**
   * 동의 체크박스 변경 핸들러
   */
  const handleAgreementChange = (checked: boolean) => {
    setIsAgreed(checked)
  }

  /**
   * 탈퇴 신청 제출 핸들러
   */
  const handleSubmit = async () => {
    if (!isAgreed) {
      // TODO: 동의하지 않은 경우 alert 표시
      return
    }

    const organization = getOrganization(organizationId)
    if (!organization) {
      // TODO: 조직 정보를 찾을 수 없을 때 error 처리
      return
    }

    // 탈퇴 확인 다이얼로그 표시
    const confirmed = await showConfirm({
      title: `${organization.departmentName}에서 탈퇴하시겠습니까?`,
      description: '신청 후에는 취소가 불가하며, 대표 관리자의 승인 후 탈퇴가 완료됩니다.',
      confirmText: '예',
      cancelText: '아니요',
    })

    if (!confirmed) {
      return
    }

    // TODO: 탈퇴 신청 API 호출
    console.log('탈퇴 신청:', organizationId)

    // 성공 alert 표시
    await showAlert(
      '관리자 승인 후 해당 조직 접근이 불가합니다.',
      '조직 탈퇴 신청이 접수되었습니다.'
    )

    // 설정 페이지로 이동
    navigate({ to: '/myinfo/settings' })
  }

  return {
    notices: NOTICES,
    isAgreed,
    handleAgreementChange,
    handleSubmit,
  }
}
