import { type ReactNode } from 'react'
import { FieldError } from '@/shared/ui/field'
import { STEP_ANIMATE_CLASS } from '../model/signup.constants'

interface StepSectionProps {
  label: string
  errorMessage?: string
  animated?: boolean
  children: ReactNode
  placeholder?: string
  className?:string
}

export const StepSection = ({
  label,
  errorMessage,
  animated = true,
  children,
  className
}: StepSectionProps) => {
  return (
    <div
      className={[
        `flex flex-col`,
        animated ? STEP_ANIMATE_CLASS : '',
        className
      ].join(' ')}
    >
      <label className="text-m-7 mb-12">{label}</label>
      {children}
      {errorMessage && <FieldError>{errorMessage}</FieldError>}
    </div>
  )
}

StepSection.displayName = 'StepSection'

