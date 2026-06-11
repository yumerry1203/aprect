import { useState, useMemo, useRef } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { useToastStore } from '@/shared/ui/toast.store'

/**
 * 프로필 수정 폼 데이터 타입
 */
export interface ProfileEditForm {
  name: string
  email: string
  phone: string
  gender: 'male' | 'female'
}

/**
 * 프로필 수정 페이지 상태 관리 hook
 */
export const useProfileEditPage = () => {
  const navigate = useNavigate()
  const toast = useToastStore()

  // TODO: API로 실제 데이터 가져오기
  const initialDataRef = useRef<ProfileEditForm>({
    name: '홍길동',
    email: 'abc@fingate.kr',
    phone: '01012341234',
    gender: 'male',
  })

  const [formData, setFormData] = useState<ProfileEditForm>(initialDataRef.current)

  /**
   * 변경 사항이 있는지 체크 (유효한 변경만)
   */
  const hasChanges = useMemo(() => {
    const nameChanged = formData.name !== initialDataRef.current.name
    const genderChanged = formData.gender !== initialDataRef.current.gender
    const isValidName = formData.name.length >= 2 && formData.name.length <= 15

    return (nameChanged || genderChanged) && isValidName
  }, [formData])

  /**
   * 이름 변경 핸들러 (15자 제한)
   */
  const handleNameChange = (value: string) => {
    if (value.length <= 15) {
      setFormData((prev) => ({ ...prev, name: value }))
    }
  }

  /**
   * 성별 변경 핸들러
   */
  const handleGenderChange = (value: string) => {
    setFormData((prev) => ({ ...prev, gender: value as 'male' | 'female' }))
  }

  /**
   * 휴대전화번호 변경 핸들러
   */
  const handlePhoneChangeClick = () => {
    navigate({ to: '/myinfo/profile/edit/phone' })
  }

  /**
   * 확인 버튼 핸들러
   */
  const handleConfirmClick = () => {
    // TODO: API로 실제 데이터 저장
    console.log('프로필 수정:', formData)
    toast.success('프로필 정보가 수정되었습니다.')
    navigate({ to: '/myinfo/profile' })
  }

  return {
    formData,
    hasChanges,
    handleNameChange,
    handleGenderChange,
    handlePhoneChangeClick,
    handleConfirmClick,
  }
}
