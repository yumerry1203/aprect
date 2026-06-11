import { useState, useEffect, useCallback } from 'react'

/**
 * 인증번호 타이머 Hook
 * 
 * @param initialResendSeconds 재전송 타이머 초기값 (기본: 60초 = 1분)
 * @param initialExpireSeconds 인증번호 만료 타이머 초기값 (기본: 300초 = 5분)
 * @returns 타이머 상태 및 제어 함수
 * 
 * @example
 * ```tsx
 * const { 
 *   resendTimer, 
 *   authCodeTimer, 
 *   formatTimer, 
 *   startResendTimer, 
 *   startAuthCodeTimer,
 *   resetTimers 
 * } = useAuthTimer()
 * 
 * // 재전송 타이머 시작 (1분)
 * startResendTimer()
 * 
 * // 인증번호 만료 타이머 시작 (5분)
 * startAuthCodeTimer(300)
 * 
 * // 타이머 표시
 * <span>{formatTimer(authCodeTimer)}</span>
 * ```
 */
export const useAuthTimer = (
  initialResendSeconds: number = 60,
  initialExpireSeconds: number = 300
) => {
  const [resendTimer, setResendTimer] = useState(0)
  const [authCodeTimer, setAuthCodeTimer] = useState(0)

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => {
        setResendTimer(resendTimer - 1)
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [resendTimer])

  useEffect(() => {
    if (authCodeTimer > 0) {
      const timer = setTimeout(() => {
        setAuthCodeTimer(authCodeTimer - 1)
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [authCodeTimer])

  const formatTimer = useCallback((seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }, [])

  const startResendTimer = useCallback((seconds?: number) => {
    setResendTimer(seconds ?? initialResendSeconds)
  }, [initialResendSeconds])

  const startAuthCodeTimer = useCallback((seconds?: number) => {
    setAuthCodeTimer(seconds ?? initialExpireSeconds)
  }, [initialExpireSeconds])

  const resetTimers = useCallback(() => {
    setResendTimer(0)
    setAuthCodeTimer(0)
  }, [])

  const canResend = resendTimer === 0
  const isAuthCodeValid = authCodeTimer > 0

  return {
    resendTimer,
    authCodeTimer,
    formatTimer,
    startResendTimer,
    startAuthCodeTimer,
    resetTimers,
    canResend,
    isAuthCodeValid,
  }
}
