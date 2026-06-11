import * as z from 'zod'

/**
 * 공통 검증 스키마
 * Zod를 사용한 폼 검증 유틸리티
 */

/**
 * 한글 에러 메시지
 */
const errorMessages = {
  required: '필수 입력 항목입니다',
  email: '유효한 이메일 주소를 입력하세요',
  phone: '유효한 전화번호를 입력하세요',
  url: '유효한 URL을 입력하세요',
  minLength: (min: number) => `최소 ${min}자 이상 입력하세요`,
  maxLength: (max: number) => `최대 ${max}자까지 입력 가능합니다`,
  min: (min: number) => `${min} 이상의 값을 입력하세요`,
  max: (max: number) => `${max} 이하의 값을 입력하세요`,
  password: '비밀번호는 8자 이상, 영문/숫자/특수문자를 포함해야 합니다',
  passwordMatch: '비밀번호가 일치하지 않습니다',
  businessNumber: '유효한 사업자등록번호를 입력하세요',
}

/**
 * 이메일 검증
 */
export const emailSchema = z
  .string()
  .min(1, errorMessages.required)
  .email(errorMessages.email)

/**
 * 비밀번호 검증 (8자 이상, 영문/숫자/특수문자 포함)
 */
export const passwordSchema = z
  .string()
  .min(1, errorMessages.required)
  .min(8, errorMessages.minLength(8))
  .regex(
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]/,
    errorMessages.password
  )

/**
 * 비밀번호 확인 검증
 */
export const passwordConfirmSchema = (passwordField = 'password') =>
  z.object({
    [passwordField]: passwordSchema,
    passwordConfirm: z.string().min(1, errorMessages.required),
  }).refine((data) => data[passwordField as keyof typeof data] === data.passwordConfirm, {
    message: errorMessages.passwordMatch,
    path: ['passwordConfirm'],
  })

/**
 * 전화번호 검증 (010-1234-5678 또는 01012345678)
 */
export const phoneSchema = z
  .string()
  .min(1, errorMessages.required)
  .regex(
    /^(01[0-9]{1})-?([0-9]{3,4})-?([0-9]{4})$/,
    errorMessages.phone
  )

/**
 * URL 검증
 */
export const urlSchema = z
  .string()
  .min(1, errorMessages.required)
  .url(errorMessages.url)

/**
 * 사업자등록번호 검증 (123-45-67890)
 */
export const businessNumberSchema = z
  .string()
  .min(1, errorMessages.required)
  .regex(
    /^\d{3}-?\d{2}-?\d{5}$/,
    errorMessages.businessNumber
  )

/**
 * 날짜 범위 검증
 */
export const dateRangeSchema = z.object({
  from: z.date({ message: '시작일을 선택하세요' }),
  to: z.date({ message: '종료일을 선택하세요' }),
}).refine((data) => data.from <= data.to, {
  message: '종료일은 시작일 이후여야 합니다',
  path: ['to'],
})

/**
 * 파일 크기 검증
 */
export const fileSizeSchema = (maxSizeMB: number) =>
  z.custom<File>((file) => {
    if (!(file instanceof File)) return false
    return file.size <= maxSizeMB * 1024 * 1024
  }, `파일 크기는 ${maxSizeMB}MB 이하여야 합니다`)

/**
 * 파일 타입 검증
 */
export const fileTypeSchema = (allowedTypes: string[]) =>
  z.custom<File>((file) => {
    if (!(file instanceof File)) return false
    return allowedTypes.includes(file.type)
  }, `허용된 파일 형식: ${allowedTypes.join(', ')}`)

/**
 * 로그인 폼 스키마
 */
export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, errorMessages.required),
})

/**
 * 초대 이메일 인증 폼 스키마
 */
export const inviteEmailSchema = z.object({
  email: emailSchema,
})

/**
 * 회원가입 1단계: 구성원 이름 (2자 이상)
 */
export const signupNameSchema = z
  .string()
  .min(1, errorMessages.required)
  .min(2, errorMessages.minLength(2))

/**
 * 회원가입 1단계 스키마 (이름 확인)
 */
export const signupStep1Schema = z.object({
  userName: signupNameSchema,
})


/**
 * 회원가입 2단계 스키마 (성별)
 */
export const signupStep2Schema = z.object({
  gender: z.enum(['male', 'female'], {
    message: '성별을 선택해 주세요',
  }),
})

/**
 * 회원가입 3단계 스키마 (휴대전화번호)
 */
export const signupStep3Schema = z.object({
  phoneNumber: phoneSchema,
})

/**
 * 회원가입 4단계 스키마 (인증번호 6자리)
 */
export const signupStep4Schema = z.object({
  authCode: z
    .string()
    .length(6, '인증번호 6자리를 입력해 주세요')
    .regex(/^\d{6}$/, '숫자 6자리를 입력해 주세요'),
})

/**
 * 이메일 스키마
 */
export const signupStepEmailSchema = z.object({
  email: emailSchema,
})

/**
 * 회원가입 폼 스키마
 */
export const signupSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  passwordConfirm: z.string().min(1, errorMessages.required),
  name: z.string().min(1, errorMessages.required).min(2, errorMessages.minLength(2)),
  phone: phoneSchema,
  agreeTerms: z.boolean().refine((val) => val === true, {
    message: '이용약관에 동의해주세요',
  }),
  agreePrivacy: z.boolean().refine((val) => val === true, {
    message: '개인정보처리방침에 동의해주세요',
  }),
}).refine((data) => data.password === data.passwordConfirm, {
  message: errorMessages.passwordMatch,
  path: ['passwordConfirm'],
})

/**
 * 행사 등록 폼 스키마
 */
export const eventSchema = z.object({
  name: z.string().min(1, errorMessages.required).max(100, errorMessages.maxLength(100)),
  description: z.string().optional(),
  startDate: z.date({ message: '시작일을 선택하세요' }),
  endDate: z.date({ message: '종료일을 선택하세요' }),
  location: z.string().min(1, errorMessages.required),
  maxParticipants: z.number().min(1, errorMessages.min(1)).optional(),
}).refine((data) => data.startDate <= data.endDate, {
  message: '종료일은 시작일 이후여야 합니다',
  path: ['endDate'],
})

/**
 * 커스텀 검증 헬퍼
 */
export const validators = {
  /**
   * 한글만 허용
   */
  korean: () =>
    z.string().regex(/^[가-힣]+$/, '한글만 입력 가능합니다'),

  /**
   * 영문만 허용
   */
  english: () =>
    z.string().regex(/^[A-Za-z]+$/, '영문만 입력 가능합니다'),

  /**
   * 숫자만 허용
   */
  number: () =>
    z.string().regex(/^\d+$/, '숫자만 입력 가능합니다'),

  /**
   * 영문 + 숫자만 허용
   */
  alphanumeric: () =>
    z.string().regex(/^[A-Za-z0-9]+$/, '영문과 숫자만 입력 가능합니다'),

  /**
   * 조건부 필수 (다른 필드에 따라)
   */
  requiredIf: <T>(condition: boolean, schema: z.ZodType<T>) =>
    condition ? schema : z.any().optional(),
}

