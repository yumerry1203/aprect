import { type UseFormReturn } from 'react-hook-form'
import { Input } from '@/shared/ui/input'

import type { StepEmailData } from '../model/signup.types'
import { StepSection } from './SignupStepSection'

interface StepEmailProps {
  form: UseFormReturn<StepEmailData>
  onNext?: () => void
  placeholder?: string
  className?: string
}

export const StepEmail = ({ form, onNext, className, placeholder }: StepEmailProps) => {
  const { register, handleSubmit, formState } = form

  return (
    <form
      onSubmit={handleSubmit(() => onNext?.())}
      className="flex flex-col gap-8"
      noValidate
    >
      <StepSection
        label="이메일"
        animated={false}
        errorMessage={formState.errors.email?.message}
        className={className}
      >
        <Input
          {...register('email')}
          type="email"
          placeholder={placeholder ?? '이메일을 입력해 주세요.'}
          error={!!formState.errors.email}
          autoComplete="email"
        />
      </StepSection>
    </form>
  )
}

StepEmail.displayName = 'StepEmail'

