import { Button } from '@/shared/ui/button'
import { BottomButtonLayout } from '@/shared/ui/bottom-button-layout'
import { NumberInput } from '@/shared/ui/number-input'
import { StepAuth } from '@/features/auth/ui/SignupStepAuth'
import { StepPhone } from '@/features/auth/ui/SignupStepPhone'
import { usePhoneChangePage } from '@/features/myinfo/hook/usePhoneChangePage'

/**
 * 휴대전화번호 변경 페이지 컴포넌트
 */
export const PhoneChangePage = () => {
  const {
    step,
    forms,
    timerText,
    phoneNumber,
    isChangeButtonDisabled,
    handleChangeClick,
    handleResendClick,
    handleDebugNext,
  } = usePhoneChangePage()

  return (
    <BottomButtonLayout
      button={
        step === 2 && (
          <Button
            size="lg"
            className="w-full rounded-none"
            onClick={handleChangeClick}
            disabled={isChangeButtonDisabled}
          >
            휴대전화번호 변경
          </Button>
        )
      }
    >
      <div className="flex flex-col px-24 pt-40 pb-60">
        <div className="text-m-1">
          {step === 1 ? (
            <>
              변경하실 휴대전화번호를
              <br />
              입력해 주세요
            </>
          ) : (
            <>
              인증번호 6자리를
              <br />
              입력해 주세요
            </>
          )}
        </div>

        {step === 1 && (
          <StepPhone
            form={forms.step3}
            className="mt-40"
            placeholder="숫자만 입력해 주세요"
          />
        )}

        {step === 2 && (
          <>
            <StepAuth
              form={forms.step4}
              timerText={timerText}
              onResend={handleResendClick}
              placeholder="숫자 6자리"
              className="mt-40"
            />

            <div className="mt-24 flex flex-col gap-8">
              <label className="text-m-7">휴대전화번호</label>
              <NumberInput
                type="tel"
                value={phoneNumber}
                onChange={() => {}}
                disabled
                clearable={false}
              />
            </div>
          </>
        )}

        {/* 삭제 예정 Button */}
        <Button
          className="mt-16"
          onClick={handleDebugNext}
          disabled={step >= 2}
        >
          다음(확인용)
        </Button>
      </div>
    </BottomButtonLayout>
  )
}

PhoneChangePage.displayName = "PhoneChangePage"
 