/**
 * 알림 타입
 * 
 * - 초대: 행사초대, 행사초대마감임박
 * - 참가: 참가여부변경
 * - 일정: 일정공유, 일정변경, 일정취소
 * - 단체복: 단체복접수, 단체복마감일변경, 단체복접수마감임박
 * - 옵션: 옵션일정선택, 옵션일정마감일변경, 옵션일정마감임박, 옵션일정변경, 옵션일정취소
 * - 행사: 행사취소
 */
export type NotiType =
  // 초대
  | '행사초대'
  | '행사초대마감임박'
  // 참가
  | '참가여부변경'
  // 일정
  | '일정공유'
  | '일정변경'
  | '일정취소'
  // 단체복
  | '단체복접수'
  | '단체복마감일변경'
  | '단체복접수마감임박'
  // 옵션
  | '옵션일정선택'
  | '옵션일정마감일변경'
  | '옵션일정마감임박'
  | '옵션일정변경'
  | '옵션일정취소'
  // 행사
  | '행사취소'

/**
 * 알림 메시지 세그먼트
 * parseNotiMessage() 의 반환 타입 (렌더링 전용)
 */
export interface NotiMessageSegment {
  text: string
  highlight?: boolean
}

/**
 * 알림 아이템 (API 응답)
 * message: 강조 구간은 [대괄호] 마커로 표시 → parseNotiMessage() 로 파싱
 */
export interface NotiItem {
  id: string
  type: NotiType
  eventName: string
  message: string
  date: string
  isRead: boolean
}

/**
 * 알림 필터 옵션
 */
export interface NotiFilterOption {
  value: string
  label: string
}
