/**
 * API 설정 - ef-app (모바일 앱)
 * 
 * ef-common의 createApiConfig를 사용하여 clientType: 'app' 설정
 */
import { createApiConfig } from '@ef/common/api'

/**
 * ef-app용 API 설정
 * clientType: 'app', version: 'v1'
 */
const apiConfig = createApiConfig({
  clientType: 'app',
  version: 'v1',
})

/**
 * API 설정 상수 (호환성 유지)
 */
export const API_CONFIG = apiConfig.config

/**
 * Gateway 패턴 URL 생성
 * 
 * @param endpoint API 엔드포인트 (예: '/login', '/auth/getPublicKey')
 * @returns Gateway URL (예: '/app/v1/login')
 * 
 * @example
 * buildApiUrl('/login') // => '/app/v1/login'
 * buildApiUrl('/auth/getPublicKey') // => '/app/v1/auth/getPublicKey'
 */
export const buildApiUrl = apiConfig.buildUrl
