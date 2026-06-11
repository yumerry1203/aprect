import { Controller, type UseFormReturn } from 'react-hook-form'
import { NumberInput } from '@/shared/ui/number-input'

import type { Step3Data } from '../model/signup.types'
import { StepSection } from './SignupStepSection'

interface StepPhoneProps {
  form: UseFormReturn<Step3Data>
  className?: string
  placeholder?: string
}

export const StepPhone = ({ form, className, placeholder }: StepPhoneProps) => {
  const { control, formState } = form
  const errorMessage = formState.errors.phoneNumber?.message

  return (
    <StepSection 
      label="휴대전화번호" 
      errorMessage={errorMessage}
      className={className}  
    >
      <Controller
        name="phoneNumber"
        control={control}
        render={({ field }) => (
          <NumberInput
            {...field}
            type="tel"
            placeholder={placeholder}
            maxLength={11}
            error={!!formState.errors.phoneNumber}
          />
        )}
      />
    </StepSection>
  )
}

StepPhone.displayName = 'StepPhone'

