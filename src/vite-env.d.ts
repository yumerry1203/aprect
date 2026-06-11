/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** API 베이스 URL */
  readonly VITE_API_BASE_URL: string
  /** 시스템 코드 */
  readonly VITE_SYSTEM_CODE: string
  /** 시스템 타이틀 */
  readonly VITE_SYSTEM_TITLE: string
  /** 앱 이름 */
  readonly VITE_APP_NAME: string
  /** 앱 버전 */
  readonly VITE_APP_VERSION: string
  /** 다음 우편번호 API URL (선택) */
  readonly VITE_DAUM_MAP_API_URL?: string
  /** 개발 모드 여부 (Vite 내장) */
  readonly DEV: boolean
  /** 프로덕션 모드 여부 (Vite 내장) */
  readonly PROD: boolean
  /** 현재 모드 (Vite 내장) */
  readonly MODE: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
