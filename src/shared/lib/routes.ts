import { type ComponentType, type LazyExoticComponent } from 'react'
import { type LucideIcon } from 'lucide-react'

/**
 * 라우트 메타 정보
 */
export interface RouteMeta {
  /** 인증 필요 여부 */
  requiresAuth?: boolean
  /** 필요한 권한 목록 */
  permissions?: string[]
  /** Breadcrumb 표시 텍스트 */
  breadcrumb?: string
  /** 페이지 제목 */
  title?: string
  /** 페이지 설명 */
  description?: string
  /** 숨김 여부 (메뉴에 표시 안 함) */
  hidden?: boolean
}

/**
 * 라우트 레이아웃 타입
 */
export type RouteLayout = 'app' | 'auth' | 'public' | 'empty'

/**
 * 라우트 설정
 */
export interface RouteConfig {
  /** 라우트 고유 ID (권한 체크용) */
  id: string
  /** 부모 라우트 ID */
  parentId: string | null
  /** 메뉴 표시 이름 */
  name: string
  /** 아이콘 (lucide-react icon name) */
  icon?: string | LucideIcon
  /** 라우트 경로 */
  path: string
  /** 컴포넌트 (lazy loaded) */
  component?: LazyExoticComponent<ComponentType<any>> | ComponentType<any>
  /** 레이아웃 타입 */
  layout: RouteLayout
  /** 메타 정보 */
  meta: RouteMeta
  /** 정렬 순서 */
  order?: number
  /** 자식 라우트 */
  children?: RouteConfig[]
}

/**
 * 메뉴 아이템 (사이드바 렌더링용)
 */
export interface MenuItem {
  id: string
  name: string
  icon?: string | LucideIcon
  path: string
  children?: MenuItem[]
  order?: number
}

/**
 * Breadcrumb 아이템
 */
export interface BreadcrumbItem {
  name: string
  path?: string
}

