/**
 * 메뉴 설정
 * 라우트 기반 네비게이션 메뉴
 */

export interface MenuItem {
  /** 메뉴 ID */
  id: string
  /** 메뉴 이름 */
  label: string
  /** 라우트 경로 */
  path: string
  /** 아이콘 (선택) */
  icon?: string
  /** 하위 메뉴 */
  children?: MenuItem[]
}

/**
 * 메인 메뉴 구성
 */
export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'home',
    label: '홈',
    path: '/',
  },
  {
    id: 'today',
    label: 'Today',
    path: '/home',
  },
  {
    id: 'events',
    label: '행사',
    path: '/events',
  },
  {
    id: 'schedule',
    label: '일정',
    path: '/schedule',
  },
  {
    id: 'noti',
    label: '알림',
    path: '/noti',
  },
  {
    id: 'myinfo',
    label: '내정보',
    path: '/myinfo',
  },
]

/**
 * 인증 관련 메뉴
 */
export const AUTH_MENU_ITEMS: MenuItem[] = [
  {
    id: 'login',
    label: '로그인',
    path: '/',
  },
  {
    id: 'signup',
    label: '회원가입',
    path: '/auth/signup',
  },
  {
    id: 'find-id',
    label: '아이디 찾기',
    path: '/auth/find-id',
  },
  {
    id: 'find-pw',
    label: '비밀번호 찾기',
    path: '/auth/find-pw',
  },
]
