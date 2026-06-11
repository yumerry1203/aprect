import { format, formatDistanceToNow, parseISO } from 'date-fns'
import { ko } from 'date-fns/locale'

/**
 * 날짜 포맷팅 유틸리티
 */
export const formatDate = {
  /**
   * 날짜를 지정된 형식으로 포맷
   * @param date - Date 객체 또는 ISO 문자열
   * @param formatStr - 포맷 문자열 (기본: 'yyyy-MM-dd')
   */
  format: (date: Date | string | null | undefined, formatStr = 'yyyy-MM-dd'): string => {
    if (!date) return ''
    const dateObj = typeof date === 'string' ? parseISO(date) : date
    return format(dateObj, formatStr, { locale: ko })
  },

  /**
   * 날짜와 시간을 포맷
   */
  datetime: (date: Date | string | null | undefined): string => {
    return formatDate.format(date, 'yyyy-MM-dd HH:mm:ss')
  },

  /**
   * 시간만 포맷
   */
  time: (date: Date | string | null | undefined): string => {
    return formatDate.format(date, 'HH:mm')
  },

  /**
   * 상대 시간 표시 (예: "3분 전")
   */
  relative: (date: Date | string | null | undefined): string => {
    if (!date) return ''
    const dateObj = typeof date === 'string' ? parseISO(date) : date
    return formatDistanceToNow(dateObj, { locale: ko, addSuffix: true })
  },

  /**
   * 년월 포맷 (예: "2024년 1월")
   */
  yearMonth: (date: Date | string | null | undefined): string => {
    return formatDate.format(date, 'yyyy년 M월')
  },
}

/**
 * 숫자 포맷팅 유틸리티
 */
export const formatNumber = {
  /**
   * 숫자를 천단위 구분자로 포맷
   * @example 1234567 -> "1,234,567"
   */
  withComma: (value: number | string | null | undefined): string => {
    if (value === null || value === undefined || value === '') return ''
    const num = typeof value === 'string' ? parseFloat(value) : value
    if (isNaN(num)) return ''
    return num.toLocaleString('ko-KR')
  },

  /**
   * 금액 포맷 (원)
   * @example 1234567 -> "1,234,567원"
   */
  currency: (value: number | string | null | undefined): string => {
    const formatted = formatNumber.withComma(value)
    return formatted ? `${formatted}원` : ''
  },

  /**
   * 퍼센트 포맷
   * @example 0.1234 -> "12.34%"
   */
  percent: (value: number | null | undefined, decimals = 2): string => {
    if (value === null || value === undefined) return ''
    return `${(value * 100).toFixed(decimals)}%`
  },

  /**
   * 파일 크기 포맷
   * @example 1234567 -> "1.18 MB"
   */
  fileSize: (bytes: number | null | undefined): string => {
    if (!bytes) return '0 B'
    const units = ['B', 'KB', 'MB', 'GB', 'TB']
    const i = Math.floor(Math.log(bytes) / Math.log(1024))
    return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${units[i]}`
  },
}

/**
 * 전화번호 포맷팅
 */
export const formatPhone = {
  /**
   * 전화번호 포맷 (하이픈 추가)
   * @example "01012345678" -> "010-1234-5678"
   */
  format: (phone: string | null | undefined): string => {
    if (!phone) return ''
    const cleaned = phone.replace(/\D/g, '')
    
    if (cleaned.length === 11) {
      return cleaned.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3')
    }
    if (cleaned.length === 10) {
      return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3')
    }
    if (cleaned.length === 9) {
      return cleaned.replace(/(\d{2})(\d{3})(\d{4})/, '$1-$2-$3')
    }
    return cleaned
  },

  /**
   * 전화번호에서 숫자만 추출
   */
  unformat: (phone: string | null | undefined): string => {
    if (!phone) return ''
    return phone.replace(/\D/g, '')
  },

  /**
   * 전화번호 일부 마스킹
   * @example "010-1234-5678" -> "010-****-5678"
   */
  mask: (phone: string | null | undefined): string => {
    if (!phone) return ''
    const formatted = formatPhone.format(phone)
    return formatted.replace(/(\d{3})-(\d{4})-(\d{4})/, '$1-****-$3')
  },
}

/**
 * 사업자등록번호 포맷팅
 */
export const formatBusinessNumber = (value: string | null | undefined): string => {
  if (!value) return ''
  const cleaned = value.replace(/\D/g, '')
  if (cleaned.length !== 10) return cleaned
  return cleaned.replace(/(\d{3})(\d{2})(\d{5})/, '$1-$2-$3')
}

/**
 * 문자열 잘라내기 (말줄임표 추가)
 */
export const truncate = (
  text: string | null | undefined,
  maxLength: number,
  suffix = '...'
): string => {
  if (!text) return ''
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + suffix
}

/**
 * 이메일 마스킹
 * @example "user@example.com" -> "u***@example.com"
 */
export const maskEmail = (email: string | null | undefined): string => {
  if (!email) return ''
  const [local, domain] = email.split('@')
  if (!local || !domain) return email
  const masked = local[0] + '*'.repeat(local.length - 1)
  return `${masked}@${domain}`
}

/**
 * 이름 마스킹
 * @example "홍길동" -> "홍*동"
 */
export const maskName = (name: string | null | undefined): string => {
  if (!name) return ''
  if (name.length === 2) {
    return name[0] + '*'
  }
  return name[0] + '*'.repeat(name.length - 2) + name[name.length - 1]
}

