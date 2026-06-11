import { Controller, type UseFormReturn } from 'react-hook-form'
import { RadioCardGroup } from '@/shared/ui/radio-card'

import type { Step2Data } from '../model/signup.types'
import { GENDER_ITEMS } from '../model/signup.constants'
import { StepSection } from './SignupStepSection'

interface StepGenderProps {
  form: UseFormReturn<Step2Data>
  onNext: () => void
  className?: string
}

export const StepGender = ({ form, onNext, className }: StepGenderProps) => {
  const errorMessage = form.formState.errors.gender?.message

  return (
    <StepSection label="성별" errorMessage={errorMessage} className={className}>
      <Controller
        name="gender"
        control={form.control}
        render={({ field }) => (
          <RadioCardGroup
            items={GENDER_ITEMS}
            value={field.value}
            columns={2}
            onChange={(value) => {
              field.onChange(value)
              onNext()
            }}
          />
        )}
      />
    </StepSection>
  )
}

StepGender.displayName = 'StepGender'

