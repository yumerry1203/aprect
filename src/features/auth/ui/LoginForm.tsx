"use client"

import { Link } from '@tanstack/react-router'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Input } from '@/shared/ui/input'
import { Button } from '@/shared/ui/button'
import { Checkbox } from '@/shared/ui/checkbox'
import { FieldError } from '@/shared/ui/field'

/**
 * 로그인 폼 Validation 스키마
 */
const loginFormSchema = z.object({
  email: z
    .string()
    .min(1, '이메일을 입력해 주세요.')
    .email('이메일 형식이 올바르지 않습니다.'),
  password: z
    .string()
    .min(1, '비밀번호를 입력해 주세요.'),
  autoLogin: z.boolean().optional(),
})

type LoginFormData = z.infer<typeof loginFormSchema>

export interface LoginFormProps {
  /** 기본 이메일 값 */
  defaultEmail?: string
  /** 기본 비밀번호 값 */
  defaultPassword?: string
  /** 기본 자동 로그인 값 */
  defaultAutoLogin?: boolean
  /** 제출 중 여부 */
  isSubmitting?: boolean
  /** 서버 에러 메시지 (예: "이메일 또는 비밀번호가 일치하지 않습니다.") */
  serverError?: string
  /** 폼 제출 핸들러 */
  onSubmit?: (data: LoginFormData) => void | Promise<void>
}

export const LoginForm = ({
  defaultEmail = '',
  defaultPassword = '',
  defaultAutoLogin = false,
  isSubmitting = false,
  serverError,
  onSubmit,
}: LoginFormProps) => {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<LoginFormData>({
    // resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: defaultEmail,
      password: defaultPassword,
      autoLogin: defaultAutoLogin,
    },
    mode: 'onBlur', // blur 시 validation
  })

  const autoLogin = watch('autoLogin')

  const handleFormSubmit = (data: LoginFormData) => {
    onSubmit?.(data)
  }

  // 서버 에러가 있으면 비밀번호 필드 아래에 표시
  const emailError = errors.email?.message
  const passwordError = errors.password?.message || serverError

  return (
    <div className="pt-76 px-24 pb-40">
      <div className="text-m-1 text-center mb-32">
        OOO와 <br/><span className="text-primary-gradient">여행을 함께</span> 하세요!
      </div>

      <form
          onSubmit={handleSubmit(handleFormSubmit)}
          noValidate
        >
        {/* 이메일 */}
        <div>
          <label
            htmlFor="login-email"
            className="text-body-3 font-medium text-foreground"
          >
            이메일
          </label>
          <Input
            id="login-email"
            type="email"
            placeholder="이메일 주소를 입력해 주세요."
            autoComplete="email"
            error={!!emailError}
            className="mt-8"
            aria-invalid={!!emailError}
            aria-describedby={emailError ? 'login-email-error' : undefined}
            {...register('email')}
          />
          {emailError && (
            <FieldError id="login-email-error">{emailError}</FieldError>
          )}
        </div>

        {/* 비밀번호 */}
        <div className="mt-12">
          <label
            htmlFor="login-password"
            className="text-body-3 font-medium text-foreground"
          >
            비밀번호
          </label>
          <Input
            id="login-password"
            type="password"
            placeholder="비밀번호를 입력해 주세요."
            autoComplete="current-password"
            // error={!!passwordError}
            className="mt-8"
            // aria-invalid={!!passwordError}
            // aria-describedby={passwordError ? 'login-password-error' : undefined}
            {...register('password')}
          />
          {/* {passwordError && (
            <FieldError id="login-password-error">{passwordError}</FieldError>
          )} */}
        </div>

        {/* 자동 로그인 */}
        <div className="mt-16 flex items-center gap-12">
          <Checkbox
            id="login-auto"
            checked={autoLogin}
            onChange={(e) => setValue('autoLogin', e.target.checked)}
            aria-label="자동 로그인"
            className="border-input"
          />
          <label
            htmlFor="login-auto"
            className="text-m-10 text-gray-2"
          >
            
            자동 로그인
          </label>
        </div>

        {/* 로그인 버튼 */}
        <Button
          type="submit"
          size="lg"
          className="mt-24 w-full rounded-lg bg-primary-gradient text-primary-foreground"
          // disabled={issSubmitting}
          
        >
          <Link to="/auth/SelectOrg">
          {isSubmitting ? '로그인 중…' : '로그인'}</Link>
        </Button>

        {/* 비밀번호 찾기 | 아이디 찾기 */}
        <div className="mt-24 flex items-center justify-center gap-16 text-m-10 text-gray-3">
          <Link
            to="/auth/FindPw"
          >
            비밀번호 찾기
          </Link>
          <span className="text-input" aria-hidden>
            |
          </span>
          <Link
            to="/auth/FindId"
          >
            아이디 찾기
          </Link>
        </div>

        {/* 초대 인증 박스 */}
        <Link
          to="/auth/InviteEmail"
          aria-label="초대 이메일 인증 가기"
        >
          <div className="mt-60 flex items-center justify-between gap-24 rounded-lg bg-primary-10 px-24 py-16">
            <div className="flex-1">
              <div className="text-m-9 text-gray-2">
                초대를 받으셨나요?
              </div>
              <div className="text-m-10 text-gray-3">
                이메일 인증으로 편하게 이용하세요
              </div>
            </div>
            
              <img
                src="/images/common/icon_email.svg"
                alt="이메일 초대"
              />
          </div>
        </Link>

        <div className="mt-16 text-center text-m-11 text-gray-3">
          서비스 신청은
          <div className="inline text-gray-2"> 웹(PC) 어드민</div>
          에서 진행해 주세요.
        </div>
      </form>
    </div>
  )
}
LoginForm.displayName = 'LoginForm'

export type { LoginFormData }
