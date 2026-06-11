import { useNavigate } from '@tanstack/react-router'

/**
 * 프로필 정보 타입
 */
export interface ProfileInfo {
  name: string
  email: string
  phone: string
  gender: string
  department: string
  position: string
  role: string
  badge?: string
}

/**
 * 프로필 조회 페이지 상태 관리 hook
 */
export const useProfilePage = () => {
  const navigate = useNavigate()

  /**
   * 프로필 수정 핸들러
   */
  const handleEditClick = () => {
    navigate({ to: '/myinfo/profile/edit' })
  }

  /**
   * 비밀번호 변경 핸들러
   */
  const handlePasswordChangeClick = () => {
    navigate({ to: '/myinfo/profile/password-change' })
  }

  // TODO: API로 실제 데이터 가져오기
  const profileInfo: ProfileInfo = {
    name: '홍길동',
    email: 'abc@fingate.kr',
    phone: '010****1234',
    gender: '남성',
    department: '메리츠강북타워',
    position: '과장',
    role: '팀장',
  }

  return {
    profileInfo,
    handleEditClick,
    handlePasswordChangeClick,
  }
}
