import { useNavigate } from '@tanstack/react-router'
import { cn } from '@/shared/lib/utils'

export interface AuthPageHeaderProps {
  /** 헤더에 표시할 제목 (예: 초대 이메일 인증, 아이디 찾기, 비밀번호 찾기) */
  title: string
  /** 뒤로가기 시 이동할 경로. 기본값 '/' */
  backTo?: string
  /** 루트에 줄 추가 클래스 */
  className?: string
}

/**
 * 인증 플로우 공통 헤더
 * 뒤로가기 버튼 + 제목. 로그인, 회원가입, 초대 이메일, 아이디/비밀번호 찾기 등에서 재사용.
 */
export const AuthPageHeader = ({
  title,
  backTo = '/',
  className,
}: AuthPageHeaderProps) => {
  const navigate = useNavigate()

  const handleBack = () => {
    navigate({ to: backTo })
  }

  return (
    <div
      className={cn('flex items-center gap-16 px-24 h-60', className)}
      role="banner"
    >
      <div className="flex items-center gap-16">
        <button
          type="button"
          onClick={handleBack}
          className="flex"
          aria-label="뒤로가기"
        >
          <img src="/images/icons/icon_back.svg" alt="뒤로가기" />
        </button>
        <div className="text-m-5">
          {title}
        </div>
      </div> 
    </div>
  )
}
AuthPageHeader.displayName = 'AuthPageHeader'
