/**
 * 환경 변수 상수
 * Vite의 import.meta.env를 타입 안전하게 사용
 */

interface Env {
  API_BASE_URL: string
  SYSTEM_CODE: string
  SYSTEM_TITLE: string
  APP_NAME: string
  APP_VERSION: string
  IS_DEV: boolean
  IS_PROD: boolean
  DAUM_MAP_API_URL: string
}

export const ENV: Env = {
  // API_BASE_URL: .env에서 설정하거나, 기본값으로 실제 서버 사용
  // 기본값: http://localhost:9999
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:9999',
  SYSTEM_CODE: import.meta.env.VITE_SYSTEM_CODE || 'EF_APP',
  SYSTEM_TITLE: import.meta.env.VITE_SYSTEM_TITLE || '행사 앱',
  APP_NAME: import.meta.env.VITE_APP_NAME || '행사 앱',
  APP_VERSION: import.meta.env.VITE_APP_VERSION || '0.0.1',
  IS_DEV: import.meta.env.DEV,
  IS_PROD: import.meta.env.PROD,
  // 다음 우편번호 API URL (기본값: 공식 CDN)
  DAUM_MAP_API_URL: import.meta.env.VITE_DAUM_MAP_API_URL || '//t1.daumcdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js',
}
