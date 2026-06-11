import { useState, useMemo } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { useAlertStore } from '@/shared/ui/alert.store'

/**
 * 비밀번호 변경 폼 데이터 타입
 */
export interface PasswordChangeForm {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

/**
 * 비밀번호 요구사항 타입
 */
export interface PasswordRequirement {
  label: string
  isValid: boolean
}

/**
 * 검증 결과 타입
 */
type ValidationResult = {
  isValid: boolean | null
  message: string | null
}

/**
 * 비밀번호 변경 페이지 상태 관리 hook
 */
export const usePasswordChangePage = () => {
  const navigate = useNavigate()
  const { showConfirm } = useAlertStore()

  const [formData, setFormData] = useState<PasswordChangeForm>({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  const [showCurrentPasswordValidation, setShowCurrentPasswordValidation] = useState(false)
  const [showConfirmPasswordValidation, setShowConfirmPasswordValidation] = useState(false)

  // TODO: API로 실제 현재 비밀번호 가져오기
  const existingPassword = '@Fingate123' // 기존 비밀번호 더미 데이터

  /**
   * 현재 비밀번호 변경 핸들러
   */
  const handleCurrentPasswordChange = (value: string) => {
    setFormData((prev) => ({ ...prev, currentPassword: value }))
    // 입력 중에는 검증 메시지 숨김
    if (showCurrentPasswordValidation) {
      setShowCurrentPasswordValidation(false)
    }
  }

  /**
   * 현재 비밀번호 검증 상태
   */
  const currentPasswordValidation = useMemo<ValidationResult>(() => {
    if (!showCurrentPasswordValidation) {
      return { isValid: null, message: null }
    }
    if (formData.currentPassword.length === 0) {
      return { isValid: null, message: null }
    }
    if (formData.currentPassword === existingPassword) {
      return { isValid: true, message: '비밀번호가 일치합니다.' }
    }
    return { isValid: false, message: '현재 비밀번호가 올바르지 않습니다.' }
  }, [formData.currentPassword, existingPassword, showCurrentPasswordValidation])

  /**
   * 새 비밀번호 변경 핸들러
   */
  const handleNewPasswordChange = (value: string) => {
    setFormData((prev) => ({ ...prev, newPassword: value }))
  }

  /**
   * 새 비밀번호 확인 변경 핸들러
   */
  const handleConfirmPasswordChange = (value: string) => {
    setFormData((prev) => ({ ...prev, confirmPassword: value }))
    // 입력 중에는 검증 메시지 숨김
    if (showConfirmPasswordValidation) {
      setShowConfirmPasswordValidation(false)
    }
  }

  /**
   * 새 비밀번호 일치 여부
   */
  const isPasswordsMatch = useMemo(() => {
    return formData.newPassword === formData.confirmPassword
  }, [formData.newPassword, formData.confirmPassword])

  /**
   * 새 비밀번호 확인 검증 상태
   */
  const confirmPasswordValidation = useMemo<ValidationResult>(() => {
    if (!showConfirmPasswordValidation) {
      return { isValid: null, message: null }
    }
    if (formData.confirmPassword.length === 0) {
      return { isValid: null, message: null }
    }
    if (isPasswordsMatch) {
      return { isValid: true, message: '비밀번호가 일치합니다.' }
    }
    return { isValid: false, message: '비밀번호가 일치하지 않습니다.' }
  }, [showConfirmPasswordValidation, formData.confirmPassword, isPasswordsMatch])

  /**
   * 비밀번호 요구사항 체크
   */
  const passwordRequirements = useMemo<PasswordRequirement[]>(() => {
    const { newPassword } = formData
    const hasEnglish = /[a-zA-Z]/.test(newPassword)
    const hasNumber = /[0-9]/.test(newPassword)
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(newPassword)
    const isValidLength = newPassword.length >= 8 && newPassword.length <= 20
    const isDifferent = newPassword !== existingPassword && newPassword.length > 0

    return [
      { label: '영문', isValid: hasEnglish },
      { label: '숫자', isValid: hasNumber },
      { label: '특수문자', isValid: hasSpecialChar },
      { label: '8자~20자 이내', isValid: isValidLength },
      { label: '기존 비밀번호와 다름', isValid: isDifferent },
    ]
  }, [formData.newPassword, existingPassword])

  /**
   * 모든 요구사항 충족 여부
   */
  const isAllRequirementsMet = useMemo(() => {
    return passwordRequirements.every((req) => req.isValid)
  }, [passwordRequirements])

  /**
   * 변경 버튼 활성화 여부
   */
  const isChangeButtonEnabled = useMemo(() => {
    return (
      formData.currentPassword.length > 0 &&
      formData.newPassword.length > 0 &&
      formData.confirmPassword.length > 0 &&
      isAllRequirementsMet
    )
  }, [
    formData.currentPassword,
    formData.newPassword,
    formData.confirmPassword,
    isAllRequirementsMet,
  ])

  /**
   * 변경 버튼 핸들러
   */
  const handleChangeClick = () => {
    // 모든 검증 표시
    setShowCurrentPasswordValidation(true)
    setShowConfirmPasswordValidation(true)

    // 이미 계산된 validation 값 재사용
    const isCurrentPasswordValid = currentPasswordValidation.isValid === true
    const isConfirmPasswordValid = confirmPasswordValidation.isValid === true

    // 모든 검증 통과 여부
    const isAllValid = isCurrentPasswordValid && isConfirmPasswordValid

    // 모든 검증 통과 시에만 성공 처리
    if (isAllValid) {
      // TODO: API로 실제 비밀번호 변경
      // 검증 메시지가 표시되도록 약간의 지연 후 성공 처리
      setTimeout(async () => {
        await showConfirm({
          title: '비밀번호 변경이 완료되었습니다. \n 다시 로그인해 주세요.',
          confirmText: '로그인하러 가기',
          cancelText: '',
        })
        navigate({ to: '/' })
      }, 500)
    }
  }

  return {
    formData,
    existingPassword,
    currentPasswordValidation,
    confirmPasswordValidation,
    passwordRequirements,
    isChangeButtonEnabled,
    handleCurrentPasswordChange,
    handleNewPasswordChange,
    handleConfirmPasswordChange,
    handleChangeClick,
  }
}
