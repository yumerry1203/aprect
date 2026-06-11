/**
 * API 유틸리티 함수
 */

import { API_CONFIG } from '@/shared/config/api-config'

/**
 * Gateway 패턴 URL 생성
 * 
 * @param endpoint API 엔드포인트 (예: '/login', '/auth/getPublicKey')
 * @returns Gateway URL (예: '/app/v1/login')
 * 
 * @example
 * buildApiUrl('/login') // => '/app/v1/login'
 * buildApiUrl('/auth/getPublicKey') // => '/app/v1/auth/getPublicKey'
 * buildApiUrl('/signup/getBizRegNo') // => '/app/v1/signup/getBizRegNo'
 */
export const buildApiUrl = (endpoint: string): string => {
  // 슬래시로 시작하지 않으면 추가
  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
  
  // Gateway 패턴: /{clientType}/{version}/{endpoint}
  // 예: /app/v1/login, /app/v1/events
  return `/${API_CONFIG.clientType}/${API_CONFIG.version}${normalizedEndpoint}`
}
