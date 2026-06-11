import { useState, useCallback } from 'react'
import { useNavigate } from '@tanstack/react-router'
import type { LoginFormData } from '../ui/LoginForm'
import { useAuthStore } from './auth.store'
import { useToast } from '@/shared/hooks/useToast'
// import { apiClient } from '@/shared/api/client'
// import { buildApiUrl } from '@/shared/config/api-config'
// import { parseApiError } from '@ef/common/api'

/**
 * 로그인 플로우 훅
 * - 라우트는 이 훅 + LoginForm 조합만 담당
 * - 부수 효과(store, toast, navigate)는 여기서 처리
 * 
 * @todo API 개발 완료 시 실제 API 연동 필요
 * - Mock 데이터 제거
 * - 아래 주석 처리된 API 호출 코드 활성화
 */
export const useLogin = () => {
  const navigate = useNavigate()
  const setAuth = useAuthStore((s) => s.setAuth)
  const toast = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [serverError, setServerError] = useState<string | undefined>()

  const handleLogin = useCallback(
    async (data: LoginFormData) => {
      setIsSubmitting(true)
      setServerError(undefined)

      try {
        /**
         * @todo 실제 API 연동 시 아래 코드로 대체
         * 
         * const response = await apiClient.post(buildApiUrl('/login'), {
         *   email: data.email,
         *   password: encryptWithPublicKey(data.password), // RSA 암호화
         * })
         * 
         * const { accessToken, refreshToken, user } = response.data.data
         * setAuth(user, accessToken, refreshToken)
         * toast.success('로그인 성공')
         * navigate({ to: '/home' })
         */

        // ====== MOCK: 개발용 임시 로직 (API 연동 시 제거) ======
        if (data.email === 'test@test.com' && data.password === 'test1234') {
          const mockUser = {
            id: '1',
            userId: 'test',
            name: '테스트 사용자',
            email: data.email,
          }
          setAuth(mockUser, 'mock-access-token', 'mock-refresh-token')

          toast.success('로그인 성공')
          navigate({ to: '/home' })
        } else {
          setServerError('이메일 또는 비밀번호가 일치하지 않습니다.')
        }
        // ====== END MOCK ======
      } catch (error) {
        // const { message } = parseApiError(error, '로그인 중 오류가 발생했습니다.')
        // setServerError(message)
        setServerError('로그인 중 오류가 발생했습니다.')
      } finally {
        setIsSubmitting(false)
      }
    },
    [navigate, setAuth, toast]
  )

  return { handleLogin, isSubmitting, serverError }
}
