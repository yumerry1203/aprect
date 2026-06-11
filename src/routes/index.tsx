import { useState } from 'react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { LoginForm } from '@/features/auth/ui/LoginForm'
import { useLogin } from '@/features/auth/model/useLogin'
import { useAuthStore } from '@/features/auth/model/auth.store'
import { OnboardingPage } from '@/features/onboarding/ui/OnboardingPage'
import { PermissionGuidePage } from '@/features/onboarding/ui/PermissionGuidePage'
import { ENV } from '@/shared/config/env'
import { Button } from '@/shared/ui/button'

// true: '/' 진입 시 권한 안내 먼저 노출, false: 다음 단계로 진행
const SHOW_PERMISSION_GUIDE_BEFORE_ONBOARDING = true
// true: '/' 진입 시 온보딩 먼저 노출, false: 로그인 화면 바로 노출
const SHOW_ONBOARDING_BEFORE_LOGIN = true

/**
 * 로그인 페이지 (루트 경로)
 * ARCHITECTURE: 라우트는 페이지 조합만 — useLogin 훅 + 레이아웃·배경 + LoginForm
 */
const LoginPage = () => {
  const { handleLogin, isSubmitting, serverError } = useLogin()
  const setAuth = useAuthStore((s) => s.setAuth)
  const navigate = useNavigate()

  const handleMockLogin = () => {
    const mockUser = {
      id: '1',
      userId: 'mock-user',
      name: '목업 사용자',
      email: 'mock@example.com',
    }
    setAuth(mockUser, 'mock-access-token', 'mock-refresh-token')
    navigate({ to: '/home' })
  }

  return (
    <div className="w-screen h-screen flex flex-col overflow-x-hidden">
      <div
        className="flex-1 flex flex-col bg-background bg-[url(/images/common/bg_login.svg)] bg-top bg-no-repeat"
        data-figma-node="4189:18128"
      >
        <div className="w-full max-w-[440px] mx-auto">
          <LoginForm
            onSubmit={handleLogin}
            isSubmitting={isSubmitting}
            serverError={serverError}
          />
          {ENV.IS_DEV && (
            <div className="px-24 pb-24">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="w-full text-m-10 text-gray-4 border-dashed"
                onClick={handleMockLogin}
              >
                목업으로 이동 (홈)
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
LoginPage.displayName = 'LoginPage'

const EntryPage = () => {
  const [showPermissionGuide, setShowPermissionGuide] = useState(SHOW_PERMISSION_GUIDE_BEFORE_ONBOARDING)
  const [showOnboarding, setShowOnboarding] = useState(SHOW_ONBOARDING_BEFORE_LOGIN)

  if (showPermissionGuide) {
    return <PermissionGuidePage onConfirm={() => setShowPermissionGuide(false)} />
  }

  if (showOnboarding) {
    return <OnboardingPage onComplete={() => setShowOnboarding(false)} />
  }

  return <LoginPage />
}
EntryPage.displayName = 'EntryPage'

export const Route = createFileRoute('/')({
  component: EntryPage,
  context: () => ({
    layout: {
      type: 'default',
    }
  })
})
