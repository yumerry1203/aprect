import type { ReactNode } from 'react'
import { Navigate } from '@tanstack/react-router'

interface ProtectedRouteProps {
  children: ReactNode
  /** 리다이렉트 경로 */
  redirectTo?: string
}

/**
 * 인증 기반 라우트 보호 컴포넌트
 * 
 * 사용법:
 * <ProtectedRoute>
 *   <MyPage />
 * </ProtectedRoute>
 */
export const ProtectedRoute = ({
  children,
  redirectTo = '/',
}: ProtectedRouteProps) => {
  // 간단한 인증 체크 (토큰 기반)
  const token = localStorage.getItem('auth-token')

  // 인증 체크
  if (!token) {
    return <Navigate to={redirectTo} />
  }

  return <>{children}</>
}

ProtectedRoute.displayName = "ProtectedRoute"
