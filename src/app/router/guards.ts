import { redirect } from '@tanstack/react-router'

/**
 * 인증 가드
 * - 인증이 필요한 페이지에서 로그인 여부 체크
 * - 로그인되지 않은 경우 로그인 페이지로 리다이렉트
 */
export const authGuard = () => {
  const token = localStorage.getItem('auth-token')
  
  if (!token) {
    throw redirect({
      to: '/',
      search: {
        redirect: window.location.pathname,
      },
    })
  }
}

/**
 * 게스트 가드
 * - 로그인하지 않은 사용자만 접근 가능한 페이지
 * - 로그인된 경우 인증 후 첫 페이지(/home)로 리다이렉트
 */
export const guestGuard = () => {
  const token = localStorage.getItem('auth-token')
  
  if (token) {
    throw redirect({ to: '/home' })
  }
}
