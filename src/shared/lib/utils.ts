import { type ClassValue, clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

/**
 * 커스텀 Tailwind 클래스를 인식하도록 확장된 twMerge
 */
const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        // Title classes
        'text-title-1',
        'text-title-2',
        'text-title-3',
        'text-title-4',
        'text-title-5',
        'text-title-6',
        'text-title-7',
        'text-title-8',
        // Body classes
        'text-body-1',
        'text-body-2',
        'text-body-3',
        'text-body-4',
        'text-body-5',
        'text-body-6',
        'text-body-7',
        'text-body-8',
        // Mobile classes
        'text-m-1',
        'text-m-2',
        'text-m-3',
        'text-m-4',
        'text-m-5',
        'text-m-6',
        'text-m-7',
        'text-m-8',
        'text-m-9',
        'text-m-10',
        'text-m-11',
        'text-m-12',
      ],
    },
  },
})

/**
 * Tailwind CSS 클래스 병합 유틸리티
 */
export const cn = (...inputs: ClassValue[]) => {
  return customTwMerge(clsx(inputs))
}

/**
 * 날짜 포맷팅
 */
export const formatDate = (date: string | Date, format: string = 'yyyy-MM-dd'): string => {
  const d = typeof date === 'string' ? new Date(date) : date
  
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')
  const seconds = String(d.getSeconds()).padStart(2, '0')
  
  return format
    .replace('yyyy', String(year))
    .replace('MM', month)
    .replace('dd', day)
    .replace('HH', hours)
    .replace('mm', minutes)
    .replace('ss', seconds)
}

/**
 * 날짜 상대 표현
 */
export const formatRelativeTime = (date: string | Date): string => {
  const d = typeof date === 'string' ? new Date(date) : date
  const now = new Date()
  const diffMs = now.getTime() - d.getTime()
  const diffSec = Math.floor(diffMs / 1000)
  const diffMin = Math.floor(diffSec / 60)
  const diffHour = Math.floor(diffMin / 60)
  const diffDay = Math.floor(diffHour / 24)
  
  if (diffSec < 60) return '방금 전'
  if (diffMin < 60) return `${diffMin}분 전`
  if (diffHour < 24) return `${diffHour}시간 전`
  if (diffDay < 7) return `${diffDay}일 전`
  
  return formatDate(d)
}

/**
 * 숫자 포맷팅 (천 단위 콤마)
 */
export const formatNumber = (num: number): string => {
  return num.toLocaleString('ko-KR')
}

/**
 * 금액 포맷팅
 */
export const formatCurrency = (amount: number, currency: string = 'KRW'): string => {
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency,
  }).format(amount)
}

/**
 * 파일 크기 포맷팅
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes'
  
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}

/**
 * 전화번호 포맷팅
 */
export const formatPhoneNumber = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '')
  const match = cleaned.match(/^(\d{3})(\d{4})(\d{4})$/)
  
  if (match) {
    return `${match[1]}-${match[2]}-${match[3]}`
  }
  
  return phone
}

/**
 * 딥 클론
 */
export const deepClone = <T>(obj: T): T => {
  return JSON.parse(JSON.stringify(obj))
}

/**
 * 디바운스
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void => {
  let timeout: number | null = null
  
  return (...args: Parameters<T>) => {
    const later = () => {
      timeout = null
      func(...args)
    }
    
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(later, wait) as unknown as number
  }
}

/**
 * 쓰로틀
 */
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

/**
 * 공통 스크롤바 스타일
 */
export const scrollbarStyle = "[&::-webkit-scrollbar]:w-12 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-track]:mr-4 [&::-webkit-scrollbar-thumb]:bg-point-gray [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:border-4 [&::-webkit-scrollbar-thumb]:border-solid [&::-webkit-scrollbar-thumb]:border-transparent [&::-webkit-scrollbar-thumb]:bg-clip-padding"
