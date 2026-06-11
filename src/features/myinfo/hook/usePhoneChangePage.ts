import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { useAlertStore } from '@/shared/ui/alert.store'
import { useToastStore } from '@/shared/ui/toast.store'
import { useAuthTimer } from '@/features/auth/hook/useAuthTimer'
import { useSignupForms } from '@/features/auth/hook/useSignupForms'
import { AUTH_CODE_TIMER_SEC } from '@/features/auth/model/signup.constants'

/**
 * 휴대전화번호 변경 페이지 상태/액션 훅
 */
export const usePhoneChangePage = () => {
  const [step, setStep] = useState<1 | 2>(1)
  const navigate = useNavigate()
  const forms = useSignupForms()
  const authTimer = useAuthTimer(step === 2, AUTH_CODE_TIMER_SEC)
  const { showConfirm } = useAlertStore()
  const toast = useToastStore()

  const moveToAuthStep = () => {
    setStep(2)
    authTimer.reset()
  }

  // TODO: 확인용 임시 버튼 제거 예정
  const handleDebugNext = () => {
    if (step === 1) {
      moveToAuthStep()
    }
  }

  const handleChangeClick = async () => {
    const isAuthValid = await forms.step4.trigger()
    if (!isAuthValid) return

    toast.success('휴대전화번호가 변경되었습니다. [확인] 버튼을 클릭하여 수정을 완료해 주세요.')
    navigate({ to: '/myinfo/profile/edit' })
  }

  const handleResendClick = async () => {
    const confirmed = await showConfirm({
      title: '인증번호를 재전송하시겠습니까?',
      description:
        '인증번호 SMS 문자가 오지 않을 경우, 휴대폰 기기나 스팸 차단 앱에서 발신번호(번호로 수신 필요)의 수신이 차단되어 있는지 확인해 주세요.',
      confirmText: '예',
      cancelText: '아니요',
    })

    if (!confirmed) return
    authTimer.reset()
  }

  return {
    step,
    forms,
    timerText: authTimer.format(),
    phoneNumber: forms.step3.watch('phoneNumber') ?? '',
    isChangeButtonDisabled: !forms.step4.formState.isValid,
    handleChangeClick,
    handleResendClick,
    handleDebugNext,
  }
}
