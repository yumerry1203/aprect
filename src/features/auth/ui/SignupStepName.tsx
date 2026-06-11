import { type UseFormReturn } from 'react-hook-form'
import { Input } from '@/shared/ui/input'

import type { Step1Data } from '../model/signup.types'
import { StepSection } from './SignupStepSection'

interface StepNameProps {
  form: UseFormReturn<Step1Data>
  onNext: () => void
  placeholder?: string
  className? : string
}

export const StepName = ({ form, onNext, className, placeholder }: StepNameProps) => {
  const { register, handleSubmit, formState } = form

  return (
    <form
      onSubmit={handleSubmit(() => onNext())}
      className="flex flex-col gap-8"
      noValidate
    >
      <StepSection
        label="이름"
        animated={false}
        errorMessage={formState.errors.userName?.message}
        className={className}
      >
        <Input
          {...register('userName')}
          placeholder={placeholder}
          error={!!formState.errors.userName}
        />
      </StepSection>
      
    </form>
  )
}

StepName.displayName = 'StepName'

