import type { ReactNode } from 'react'
import { useEffect } from 'react'
import { Outlet, useMatches, useLocation } from '@tanstack/react-router'
import { cn } from '@/shared/lib/utils'
import { Header } from './Header'
import { DetailHeader } from './DetailHeader'
import { BottomNav } from './BottomNav'

interface AppLayoutProps {
  children?: ReactNode
  className?: string
}

/**
 * 라우트 레이아웃 설정
 * React Native 전환 시에도 동일한 패턴 사용 가능
 */
export interface RouteLayoutConfig {
  /** 레이아웃 타입: 'default' (1depth) 또는 'detail' (2depth) */
  type: 'default' | 'detail'
  /** 2depth일 때 헤더 타이틀 */
  title?: string
  /** 하단 네비게이션 표시 여부 (기본값: type에 따라 자동 결정) */
  showBottomNav?: boolean
  bgColor?: string
  /** 뒤로가기 버튼 클릭 시 이벤트 */
  onBack?: () => void
}

/**
 * 현재 라우트의 layout 설정을 가져옵니다
 */
const useLayoutConfig = (): RouteLayoutConfig => {
  const matches = useMatches()
  const currentMatch = matches[matches.length - 1]
  const routeContext = currentMatch?.context
  
  // main.tsx에서 RouteContext 타입이 확장되어 있음
  return (routeContext as { layout?: RouteLayoutConfig })?.layout || { type: 'default' }
}

/**
 * 앱 레이아웃
 * 모바일 친화적 레이아웃 (Header + Content + BottomNav)
 * 
 * @example
 * ```tsx
 * // routes/_authenticated.tsx
 * const AuthenticatedRoute = () => <AppLayout />
 * 
 * // 2depth 라우트에서 context 설정
 * export const Route = createFileRoute('/_authenticated/events/$id')({
 *   component: EventDetailPage,
 *   context: () => ({
 *     layout: {
 *       type: 'detail',
 *       title: '행사 상세',
 *     }
 *   })
 * })
 * ```
 */
export const AppLayout = ({ children, className }: AppLayoutProps) => {
  const layoutConfig = useLayoutConfig()
  const isDetailPage = layoutConfig.type === 'detail'
  const showBottomNav = layoutConfig.showBottomNav ?? !isDetailPage
  const location = useLocation()

  // 페이지 이동 시 스크롤을 맨 위로 올림
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className={cn("min-h-screen", className, layoutConfig.bgColor)}>
      {isDetailPage ? (
        <DetailHeader title={layoutConfig.title || ''} onBack={layoutConfig.onBack} />
      ) : (
        <Header />
      )}
      
      <main 
        className={cn("pt-60 h-[100vh] max-w-[600px] mx-auto", showBottomNav && "pb-60")}
        role="main"
      >
        {children || <Outlet />}
      </main>
      
      {showBottomNav && <BottomNav />}
    </div>
  )
} 
AppLayout.displayName = "AppLayout"
