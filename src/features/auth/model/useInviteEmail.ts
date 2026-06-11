import { useState, useCallback } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { useToast } from '@/shared/hooks/useToast'
import { useSignupStore } from './signup.store'
// import { apiClient } from '@/shared/api/client'
// import { buildApiUrl } from '@/shared/config/api-config'
// import { parseApiError } from '@ef/common/api'

export interface InviteEmailFormData {
  email: string
}

/**
 * 초대 이메일 인증 플로우 훅
 * - 인증 성공 시 signup store에 이메일·초대자 등록 이름 저장 후 회원가입 페이지로 이동
 * 
 * @todo API 개발 완료 시 실제 API 연동 필요
 * - Mock 데이터 제거
 * - 아래 주석 처리된 API 호출 코드 활성화
 */
export const useInviteEmail = () => {
  const navigate = useNavigate()
  const toast = useToast()
  const setInviteData = useSignupStore((s) => s.setInviteData)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = useCallback(
    async (data: InviteEmailFormData) => {
      setIsSubmitting(true)

      try {
        /**
         * @todo 실제 API 연동 시 아래 코드로 대체
         * 
         * const response = await apiClient.post(buildApiUrl('/invite/verify'), {
         *   email: data.email,
         * })
         * 
         * const { inviteUserName } = response.data.data
         * setInviteData({ email: data.email, userName: inviteUserName })
         * toast.success('이메일 인증이 완료되었습니다.')
         * navigate({ to: '/auth/SignUp' })
         */

        // ====== MOCK: 개발용 임시 로직 (API 연동 시 제거) ======
        const mockUserName = '테스트' // API 응답에서 초대자가 등록한 이름으로 교체

        setInviteData({ email: data.email, userName: mockUserName })
        toast.success('이메일 인증이 완료되었습니다.')
        navigate({ to: '/auth/SignUp' })
        // ====== END MOCK ======
      } catch (error) {
        // const { message } = parseApiError(error, '이메일 인증에 실패했습니다.')
        // toast.error(message)
        toast.error('이메일 인증에 실패했습니다.')
      } finally {
        setIsSubmitting(false)
      }
    },
    [navigate, toast, setInviteData]
  )

  return { handleSubmit, isSubmitting }
}
