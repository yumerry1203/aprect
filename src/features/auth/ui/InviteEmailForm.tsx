import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { inviteEmailSchema } from '@/shared/lib/validation'
import type { z } from 'zod'
import { cn } from '@/shared/lib/utils'
import { Input } from '@/shared/ui/input'
import { Button } from '@/shared/ui/button'
import { FieldError } from '@/shared/ui/field'
import { BottomButtonLayout } from '@/shared/ui/bottom-button-layout'
import { Link } from '@tanstack/react-router'

type InviteEmailFormData = z.infer<typeof inviteEmailSchema>

export interface InviteEmailFormProps {
  /** 기본 이메일 값 */
  defaultEmail?: string
  /** 제출 중 여부 */
  isSubmitting?: boolean
  /** 서버 에러 메시지 */
  serverError?: string
  /** 폼 제출 핸들러 */
  onSubmit?: (data: InviteEmailFormData) => void | Promise<void>
}

export const InviteEmailForm = ({
  defaultEmail = '',
  isSubmitting = false,
  serverError,
  onSubmit,
}: InviteEmailFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<InviteEmailFormData>({
    resolver: zodResolver(inviteEmailSchema),
    defaultValues: {
      email: defaultEmail,
    },
    mode: 'onChange', // 실시간 검증 → 버튼 활성/스타일을 formState.isValid 하나로 처리
  })

  const emailError = errors.email?.message ?? serverError
  const canSubmit = isValid && !isSubmitting

  const handleFormSubmit = (data: InviteEmailFormData) => {
    onSubmit?.(data)
  }

  return (
    <BottomButtonLayout
      button={
        <Button
          type="submit"
          form="invite-email-form"
          size="lg"
          className={cn(
            'w-full rounded-none',
            canSubmit && 'bg-primary-gradient text-primary-foreground'
          )}
          disabled={!canSubmit}
        >
          <Link to="/auth/SignUp" className="flex items-center justify-center w-full h-full ">
            {isSubmitting ? '인증 중…' : '인증하기'}
          </Link>
        </Button>
      }
    >
      <div className="flex flex-col px-24 pt-40 pb-60">
        <div className="text-m-1">
          초대 받은 이메일 주소를<br/>
          입력해 주세요
        </div>

        <form
          id="invite-email-form"
          onSubmit={handleSubmit(handleFormSubmit)}
          noValidate
          className="mt-40"
        >
          <label
            htmlFor="invite-email"
            className="text-body-3 font-medium text-foreground"
          >
            이메일
          </label>
          <Input
            id="invite-email"
            type="email"
            placeholder="이메일 주소를 입력해 주세요"
            className="mt-12"
            autoComplete="email"
            error={!!emailError}
            aria-invalid={!!emailError}
            aria-describedby={emailError ? 'invite-email-error' : undefined}
            {...register('email')}
          />
          {emailError && (
            <FieldError id="invite-email-error">{emailError}</FieldError>
          )}
        </form>
      </div>

    </BottomButtonLayout>
  )
}
InviteEmailForm.displayName = 'InviteEmailForm'

export type { InviteEmailFormData }
