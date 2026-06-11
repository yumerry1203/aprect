import type { RadioCardItem } from '@/shared/ui/radio-card'

export const SIGNUP_STEP_TITLE = [
  '이름을 확인해 주세요',
  '성별을 선택해 주세요',
  '휴대전화번호를 입력해 주세요',
  '인증번호를 입력해 주세요',
]

export const FINDID_STEP_TITLE = [
  '이름을 입력해 주세요',
  '휴대전화번호를 입력해 주세요',
  '인증번호를 입력해 주세요',
]

export const FINDPW_STEP_TITLE = [
  '이메일 주소를 입력해 주세요',
  '휴대전화번호를 입력해 주세요',
  '인증번호를 입력해 주세요',
]

export const STEP_ANIMATE_CLASS =
  'animate-in slide-in-from-top-4 fade-in-0 duration-500'

export const AUTH_CODE_TIMER_SEC = 5 * 60

export const GENDER_ITEMS: RadioCardItem[] = [
  {
    value: 'male',
    label: '남성',
    icon: <img src="/images/common/icon_male.svg" alt="남성" className="w-32 h-32" />,
    iconActive: <img src="/images/common/icon_male_color.svg" alt="남성" className="w-32 h-32" />,
  },
  {
    value: 'female',
    label: '여성',
    icon: <img src="/images/common/icon_female.svg" alt="여성" className="w-32 h-32" />,
    iconActive: <img src="/images/common/icon_female_color.svg" alt="여성" className="w-32 h-32" />,
  },
]
