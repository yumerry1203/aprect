import { Button } from '@/shared/ui/button'
import { useState } from "react"
import { BottomButtonLayout } from '@/shared/ui/bottom-button-layout'
import { useNavigate } from '@tanstack/react-router'
import { useAuthTimer } from '../hook/useAuthTimer'

import {
  AUTH_CODE_TIMER_SEC,
  FINDID_STEP_TITLE,
} from '../model/signup.constants'
import { useSignupForms } from '../hook/useSignupForms'
import { useSignupStore } from '../model/signup.store'
import { StepName } from './SignupStepName'
import { StepPhone } from './SignupStepPhone'
import { StepAuth } from './SignupStepAuth'


/**
 * 아이디 찾기 페이지 컴포넌트
 */
export const FindIdPage = () => {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)

  // 인증 타이머
  const authTimer = useAuthTimer(step === 4, AUTH_CODE_TIMER_SEC)

  const { inviteUserName } = useSignupStore()
  const forms = useSignupForms(inviteUserName ?? undefined)
  const goNext = () => {
      setStep(step + 1)
  }

  return (
    <BottomButtonLayout
      button={
        step >= 2 && (
          <Button
            size="lg"
            className="w-full rounded-none"    
            onClick={() => navigate({ to: '/auth/SelectId' })}      
          >        
            다음
          </Button>        
        )
      }
    >
      <div className="flex flex-col px-24 pt-40 pb-60">
        <div className="text-m-1">
          {FINDID_STEP_TITLE[step - 1]}
        </div>

        <div className="flex flex-col mt-40">
          {/* 인증 */}
          {step >= 3 && (
            <StepAuth
              form={forms.step4}
              timerText={authTimer.format()}
              onResend={authTimer.reset}          
              placeholder='숫자 6자리'
            />            
          )}

          {/* 휴대전화번호 */}
          {step >= 2 && (
            <StepPhone 
              form={forms.step3}
              className="mt-40"
              placeholder='숫자만 입력해 주세요'
            />          
          )}

          {/* 이름 */}
          {step >= 1 && (
            <StepName
              form={forms.step1}
              onNext={() => setStep(2)}
              placeholder='가입 시 입력한 이름을 입력해 주세요.'
              className='mt-40'
            />   
          )}          
        </div>

        {/* 삭제 예정 Button */}
        <Button
          className="mt-16"
          onClick={goNext}
          disabled={step >= 3}
        >
          다음(확인용)
        </Button>
      </div>
    </BottomButtonLayout>
  )
}

FindIdPage.displayName = "FindIdPage"