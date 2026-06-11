import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { ENV } from '@/shared/config/env'
import { API_RESPONSE_CODES, API_ERROR_CODES, getErrorMessage } from '@ef/common/api'
import type { ServerResponse, ApiError } from '@ef/common/types'
import { authStorage } from '@/core/storage'

/**
 * Axios 인스턴스 생성
 * 인증 토큰, 에러 핸들링, 인터셉터 설정
 */
export const apiClient = axios.create({
  baseURL: ENV.API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * 요청 인터셉터: 인증 토큰 자동 추가
 */
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    // authStorage에서 토큰 가져오기 (플랫폼 독립)
    const token = await authStorage.getToken()
    
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }
    
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

/**
 * 응답 인터셉터: 서버 응답 형식 처리 및 에러 핸들링
 */
apiClient.interceptors.response.use(
  (response) => {
    // 서버 응답 형식: { code: number, message: string, data: T | null }
    // Gateway 에러: { code, message, success: false }
    const serverResponse = response.data as ServerResponse
    
    // Gateway 에러 체크 (success: false)
    if (serverResponse.success === false) {
      const error: ApiError = {
        code: serverResponse.code,
        message: serverResponse.message || getErrorMessage(serverResponse.code),
        status: response.status,
      }
      return Promise.reject(error)
    }
    
    // code가 1이 아니면 에러로 처리
    if (serverResponse.code !== undefined && serverResponse.code !== API_RESPONSE_CODES.SUCCESS) {
      const error: ApiError = {
        code: serverResponse.code,
        message: serverResponse.message || getErrorMessage(serverResponse.code),
      }
      return Promise.reject(error)
    }
    
    return response
  },
  async (error: AxiosError) => {
    // 네트워크 에러 또는 서버 응답 에러
    if (error.response) {
      const serverResponse = error.response.data as ServerResponse
      
      // 서버 응답이 있는 경우
      if (serverResponse && serverResponse.code !== undefined) {
        const apiError: ApiError = {
          code: serverResponse.code,
          message: serverResponse.message || getErrorMessage(serverResponse.code),
          status: error.response.status,
        }
        
        // Gateway JWT 인증 오류 (11XXX) 또는 Common 인증 오류 (92XXX) - 로그인 페이지로 리다이렉트
        const isJwtError = typeof serverResponse.code === 'number' && 
          serverResponse.code >= API_ERROR_CODES.JWT_TOKEN_MISSING && 
          serverResponse.code <= API_ERROR_CODES.JWT_AUDIENCE_INVALID
        const isUnauthorizedError = typeof serverResponse.code === 'number' && 
          serverResponse.code === API_ERROR_CODES.UNAUTHORIZED
        const isUnauthorizedStatus = error.response.status === 401
        
        // 개발 모드에서 dev-token으로 로그인한 경우 인증 에러 무시 (개발용 빠른 로그인)
        const token = await authStorage.getToken()
        const isDevToken = token?.startsWith('dev-token-')
        
        if ((isJwtError || isUnauthorizedError || isUnauthorizedStatus) && !isDevToken) {
          await authStorage.clearAll()
          
          // 로그인 페이지가 아닌 경우에만 리다이렉트
          if (typeof window !== 'undefined' && window.location.pathname !== '/') {
            window.location.href = '/'
          }
        }
        
        // Gateway 서버 오류 (19XXX) - 사용자에게 알림
        const isServerError = typeof serverResponse.code === 'number' && 
          (serverResponse.code >= API_ERROR_CODES.BACKEND_CONNECTION_FAILED && 
           serverResponse.code <= API_ERROR_CODES.GATEWAY_INTERNAL_ERROR)
        
        if (isServerError) {
          // 서버 오류는 이미 에러 메시지가 설정되어 있으므로 추가 처리 불필요
          // 필요시 여기에 로깅 또는 모니터링 코드 추가 가능
        }
        
        return Promise.reject(apiError)
      }
      
      // 서버 응답이 없는 경우 (예: HTML 에러 페이지)
      const apiError: ApiError = {
        code: error.response.status,
        message: error.message || '서버 오류가 발생했습니다.',
        status: error.response.status,
      }
      
      return Promise.reject(apiError)
    }
    
    // 네트워크 에러 (서버 응답 없음)
    const apiError: ApiError = {
      code: 'NETWORK_ERROR',
      message: '네트워크 오류가 발생했습니다. 인터넷 연결을 확인해주세요.',
    }
    
    return Promise.reject(apiError)
  }
)

/**
 * 페이지네이션 응답 타입
 */
export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

// ApiError, ServerResponse는 shared/types/api.ts에서 import
