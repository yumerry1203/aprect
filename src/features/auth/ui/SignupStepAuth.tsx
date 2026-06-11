import { Controller, type UseFormReturn } from 'react-hook-form'
import { NumberInput } from '@/shared/ui/number-input'
import { Button } from '@/shared/ui/button'

import type { Step4Data } from '../model/signup.types'
import { StepSection } from './SignupStepSection'

interface StepAuthProps {
  form: UseFormReturn<Step4Data>
  timerText: string
  onResend: () => void
  className?: string
  placeholder?: string
}

export const StepAuth = ({ form, timerText, onResend, className, placeholder }: StepAuthProps) => {
  const { control, formState } = form
  const errorMessage = formState.errors.authCode?.message

  return (
    <StepSection label="인증번호" errorMessage={errorMessage} className={className}>
      <div className="relative">
        <Controller
          name="authCode"
          control={control}
          render={({ field }) => (
            <NumberInput
              {...field}
              placeholder={placeholder}
              maxLength={6}
              error={!!formState.errors.authCode}
              clearable={false}
            />
          )}
        />
        <span className="absolute top-14 right-24 text-body-1 text-primary">
          {timerText}
        </span>
      </div>

      <Button type="button" variant="common" size="lg" onClick={onResend} className="mt-8">
        재전송
      </Button>
    </StepSection>
  )
}

StepAuth.displayName = 'StepAuth'

