/**
 * API 타입 (ef-common에서 re-export)
 * 
 * @see @ef/common/types for source implementation
 */
export type {
  ApiEndpoint,
  ServerResponse,
  ApiError,
  PublicKeyResponse,
  BaseApiRequestOptions,
  UploadProgress,
  PaginatedResponse,
} from '@ef/common/types'

import { type AxiosRequestConfig } from 'axios'
import type { BaseApiRequestOptions } from '@ef/common/types'

/**
 * API 요청 옵션 (Axios 확장)
 * ef-app 전용 - Axios 의존성 포함
 */
export interface ApiRequestOptions extends AxiosRequestConfig, BaseApiRequestOptions {}

