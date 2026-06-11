import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/**
 * 사용자 정보 타입
 */
export interface User {
  id: string
  userId: string
  name: string
  email?: string
  phone?: string
  role?: string
  organizationId?: string
  organizationName?: string
}

/**
 * 인증 상태 타입
 */
interface AuthState {
  // 상태
  user: User | null
  accessToken: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  
  // 액션
  setAuth: (user: User, accessToken: string, refreshToken?: string) => void
  setUser: (user: User) => void
  setTokens: (accessToken: string, refreshToken?: string) => void
  clearAuth: () => void
  
  // 조직 관련
  currentOrganizationId: string | null
  setCurrentOrganization: (organizationId: string) => void
}

/**
 * Auth Store
 * 인증 상태 관리 (Zustand + persist)
 * 
 * ## 사용법
 * ```tsx
 * import { useAuthStore } from '@/stores/auth.store'
 * 
 * const { user, isAuthenticated, setAuth, clearAuth } = useAuthStore()
 * 
 * // 로그인 시
 * setAuth(userData, accessToken, refreshToken)
 * 
 * // 로그아웃 시
 * clearAuth()
 * 
 * // 인증 체크
 * if (isAuthenticated) {
 *   // 인증된 사용자
 * }
 * ```
 */
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      // 초기 상태
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      currentOrganizationId: null,

      // 로그인 (전체 설정)
      setAuth: (user, accessToken, refreshToken) => {
        // 토큰을 localStorage에도 저장 (API 인터셉터용)
        localStorage.setItem('auth-token', accessToken)
        if (refreshToken) {
          localStorage.setItem('refresh-token', refreshToken)
        }
        
        set({
          user,
          accessToken,
          refreshToken: refreshToken || null,
          isAuthenticated: true,
          currentOrganizationId: user.organizationId || null,
        })
      },

      // 사용자 정보만 업데이트
      setUser: (user) => {
        set({ user })
      },

      // 토큰만 업데이트 (토큰 갱신 시)
      setTokens: (accessToken, refreshToken) => {
        localStorage.setItem('auth-token', accessToken)
        if (refreshToken) {
          localStorage.setItem('refresh-token', refreshToken)
        }
        
        set({
          accessToken,
          refreshToken: refreshToken || null,
        })
      },

      // 로그아웃 (전체 초기화)
      clearAuth: () => {
        localStorage.removeItem('auth-token')
        localStorage.removeItem('refresh-token')
        
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
          currentOrganizationId: null,
        })
      },

      // 현재 조직 설정
      setCurrentOrganization: (organizationId) => {
        set({ currentOrganizationId: organizationId })
      },
    }),
    {
      name: 'auth-storage', // localStorage key
      partialize: (state) => ({
        // persist할 상태만 선택 (토큰은 별도 저장)
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        currentOrganizationId: state.currentOrganizationId,
      }),
    }
  )
)
