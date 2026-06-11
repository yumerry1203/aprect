import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { Button } from './button'

export type ErrorVariant = 'network' | 'notFound' | 'forbidden'

interface ErrorPageProps {
  /** 에러 타입 (variant가 지정되면 icon, title, description은 자동 설정) */
  variant?: ErrorVariant
  /** 커스텀 아이콘 (이미지 URL 문자열 또는 ReactNode) */
  icon?: string | ReactNode
  /** 커스텀 제목 */
  title?: string
  /** 커스텀 설명 */
  description?: string
  /** 재시도 버튼 클릭 핸들러 (variant가 'network'인 경우 사용) */
  onRetry?: () => void
  /** 링크 텍스트 (variant가 'notFound' 또는 'forbidden'인 경우 사용) */
  linkText?: string
  /** 링크 경로 (variant가 'notFound' 또는 'forbidden'인 경우 사용) */
  linkTo?: string
}

/**
 * 에러 페이지 컴포넌트
 * 
 * variant prop으로 네트워크 오류, 404, 403 등을 처리합니다.
 */
export const ErrorPage = ({
  variant,
  icon,
  title,
  description,
  onRetry,
  linkText,
  linkTo = '/',
}: ErrorPageProps) => {
  const getErrorConfig = () => {
    switch (variant) {
      case 'network':
        return {
          iconUrl: '/images/icons/icon_network_error.svg',
          title: '네트워크에 연결할 수 없습니다',
          description: '모바일 데이터 또는 Wi-Fi 연결 상태를 확인 후\n 다시 시도해 주세요.',
          showRetry: true,
        }
      case 'notFound':
        return {
          iconUrl: '/images/icons/icon_temporary_error.svg',
          title: '일시적인 오류가 발생했습니다',
          description: '서비스 이용에 불편을 드려 죄송합니다.\n 잠시 후 다시 이용해 주세요.',
          showRetry: false,
        }
      case 'forbidden':
        return {
          iconUrl: undefined,
          title: '접근 권한이 없습니다',
          description: '이 페이지에 접근할 권한이 없습니다.\n 관리자에게 문의해 주세요.',
          showRetry: false,
        }
      default:
        return {
          iconUrl: undefined,
          title: title || '오류가 발생했습니다',
          description,
          showRetry: false,
        }
    }
  }

  const config = variant ? getErrorConfig() : null
  const finalTitle = title || config?.title || '오류가 발생했습니다'
  const finalDescription = description || config?.description
  const showRetry = config?.showRetry ?? false

  const renderIcon = () => {
    if (icon) {
      if (typeof icon === 'string') {
        if (!icon.trim()) return null
        return (
          <img
            src={icon}
            alt=""
            className="mx-auto w-[120px] h-[120px]"
          />
        )
      }
      return icon
    }

    if (config?.iconUrl && config.iconUrl.trim()) {
      return (
        <img
          src={config.iconUrl}
          alt=""
          className="mx-auto w-[94px] h-[94px]"
        />
      )
    }

    return null
  }

  const handleRetry = () => {
    if (onRetry) {
      onRetry()
    } else {
      window.location.reload()
    }
  }

  const renderedIcon = renderIcon()

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex-1 flex items-center justify-center px-24 relative">
        <div
          className="absolute inset-x-0 top-0 w-full h-[312px]"
          style={{
            background:
              'linear-gradient(180deg, rgba(25, 210, 151, 0.04) 0%, rgba(13, 194, 244, 0.04) 48.31%, rgba(255, 255, 255, 0.04) 96.61%)',
          }}
        />

        <div className="text-center w-full max-w-[400px] relative z-10">
          {renderedIcon && <div className="mb-16">{renderedIcon}</div>}

          <h1 className="text-m-1">{finalTitle}</h1>

          {finalDescription && (
            <p className="text-m-8 mt-40 whitespace-pre-line">{finalDescription}</p>
          )}
        </div>
      </div>

      {showRetry ? (
        <Button
          variant="default"
          size="lg"
          onClick={handleRetry}
          className="w-full max-w-[400px] mx-auto rounded-none"
        >
          재시도
        </Button>
      ) : (
        <Link to={linkTo} className="block w-full max-w-[400px] mx-auto">
          <Button variant="default" size="lg" className="w-full rounded-none">
            {linkText || '로그인 페이지로 이동'}
          </Button>
        </Link>
      )}
    </div>
  )
}

/**
 * 403 권한 없음 페이지
 */
export const Forbidden = () => {
  return <ErrorPage variant="forbidden" />
}

/**
 * 404 페이지
 */
export const NotFound = () => {
  return <ErrorPage variant="notFound" />
}

/**
 * 네트워크 오류 페이지
 */
export const NetworkError = ({ onRetry }: { onRetry?: () => void }) => {
  return <ErrorPage variant="network" onRetry={onRetry} />
}

