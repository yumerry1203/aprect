
import { BottomButtonLayout } from '@/shared/ui/bottom-button-layout'
import { Button } from '@/shared/ui/button'
import { useNavigate } from '@tanstack/react-router'
import { SignUpTermsPopup } from '.'
import { useState } from 'react'
import { useToast } from '@/shared/hooks/useToast'

import { useSignupStore } from '../model/signup.store'
import { useSignupForms } from '../hook/useSignupForms'
import { useSignupFlow } from '../hook/useSignupFlow'
import { useAuthTimer } from '../hook/useAuthTimer'
import {
  AUTH_CODE_TIMER_SEC,
  SIGNUP_STEP_TITLE,
} from '../model/signup.constants'

import type { Step3Data } from '../model/signup.types'
import { StepName } from './SignupStepName'
import { StepGender } from './SignupStepGender'
import { StepPhone } from './SignupStepPhone'
import { StepAuth } from './SignupStepAuth'

/* ------------------------------------------------------------------ */
/* SignUpPage */
/* ------------------------------------------------------------------ */
export const SignUpPage = () => {
  const { inviteUserName } = useSignupStore()
  const navigate = useNavigate()
  const [termsOpen, setTermsOpen] = useState(false)
  const forms = useSignupForms(inviteUserName ?? undefined)
  
  // step 플로우
  const [step, setStep] = useState(1)
  const phoneNumber = forms.step3.watch('phoneNumber')
  useSignupFlow({ step, phoneNumber, setTermsOpen })

  // 인증 타이머
  const authTimer = useAuthTimer(step === 4, AUTH_CODE_TIMER_SEC)

  const toast = useToast()
  const [isSendingSms, setIsSendingSms] = useState(false)
  const onStep3Submit = async (_data: Step3Data) => {
    setIsSendingSms(true)
    try {
      // TODO: SMS 인증번호 발송 API
      toast.success('인증 문자가 발송되었습니다.')
      setStep(4)
      // setAuthTimerSec(AUTH_CODE_TIMER_SEC)
    } catch {
      toast.error('인증 문자 발송에 실패했습니다.')
    } finally {
      setIsSendingSms(false)
    }
  }

  return (
    <BottomButtonLayout
      button={
        step === 4 && (
        <Button
          size="lg"
          className="w-full rounded-none"    
          onClick={() => navigate({ to: '/auth/SettingPw' })}      
        >        
          다음
        </Button>
        )
      }
    >
      <div className="px-24 pt-40 pb-60">
        <div className="text-m-1">
          {SIGNUP_STEP_TITLE[step - 1]}
        </div>

        {/* 인증번호 */}
        {step >= 4 && (
          <StepAuth
            form={forms.step4}
            timerText={authTimer.format()}
            onResend={authTimer.reset}
            className="mt-40"
            placeholder="숫자 6자리"
          />
        )}

        {/* 휴대전화번호 */}
        {step >= 3 && (
          <StepPhone 
            form={forms.step3} 
            className="mt-16"
            placeholder='숫자만 입력해 주세요.'
          />
        )}

        {/* 성별 선택 */}
        {step >= 2 && (
          <StepGender
            form={forms.step2}
            onNext={() => setStep(3)}
            className="mt-40"
          />
        )}

        {/* 이름 확인 */}
        {step >= 1 && (<>
          <StepName
            form={forms.step1}
            onNext={() => setStep(2)}
            className="mt-40"
            placeholder='이름을 입력해 주세요.'
          />
          <Button
            type="button"
            size="lg"
            variant="common"
            className="w-full mt-8"
            onClick={() => setStep(2)}
          >
            확인
          </Button>
          <div className="flex gap-4 mt-16">
            <img src="/images/common/icon_tooltip_gray2.svg" alt="알림" className="w-24 h-24" />
            <div className="text-m-11 text-gray-3">이름 변경 필요 시, 수정 후 [확인] 버튼을 클릭해 주세요</div>
          </div>
        </>
        )}
      </div>

      <SignUpTermsPopup
        open={termsOpen}
        onOpenChange={setTermsOpen}
        onConfirm={async () => {
          await onStep3Submit(forms.step3.getValues())
        }}
        isSubmitting={isSendingSms}
      />
    </BottomButtonLayout>
  )
}

SignUpPage.displayName = 'SignUpPag'