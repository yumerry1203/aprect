import type { NotiItem, NotiFilterOption, NotiType } from './noti.types'

/**
 * NotiType별 메타 정보 (아이콘 경로 + 라벨)
 * 아이콘 SVG 6종을 15개 타입에 매핑
 */
export const NOTI_TYPE_META: Record<NotiType, { icon: string; label: string }> = {
  // 초대
  '행사초대':           { icon: '/images/icons/icon_noti_invite.svg',     label: '행사 초대' },
  '행사초대마감임박':   { icon: '/images/icons/icon_noti_invite.svg',     label: '행사 초대 마감임박' },
  // 참가
  '참가여부변경':       { icon: '/images/icons/icon_noti_attendance.svg', label: '참가 여부 변경' },
  // 일정
  '일정공유':           { icon: '/images/icons/icon_noti_schedule.svg',   label: '일정 공유' },
  '일정변경':           { icon: '/images/icons/icon_noti_schedule.svg',   label: '일정 변경' },
  '일정취소':           { icon: '/images/icons/icon_noti_schedule.svg',   label: '일정 취소' },
  // 단체복
  '단체복접수':         { icon: '/images/icons/icon_noti_uniform.svg',    label: '단체복 접수' },
  '단체복마감일변경':   { icon: '/images/icons/icon_noti_uniform.svg',    label: '단체복 마감일 변경' },
  '단체복접수마감임박': { icon: '/images/icons/icon_noti_uniform.svg',    label: '단체복 접수 마감임박' },
  // 옵션
  '옵션일정선택':       { icon: '/images/icons/icon_noti_option.svg',     label: '옵션 일정 선택' },
  '옵션일정마감일변경': { icon: '/images/icons/icon_noti_option.svg',     label: '옵션 일정 마감일 변경' },
  '옵션일정마감임박':   { icon: '/images/icons/icon_noti_option.svg',     label: '옵션 일정 마감임박' },
  '옵션일정변경':       { icon: '/images/icons/icon_noti_option.svg',     label: '옵션 일정 변경' },
  '옵션일정취소':       { icon: '/images/icons/icon_noti_option.svg',     label: '옵션 일정 취소' },
  // 행사
  '행사취소':           { icon: '/images/icons/icon_noti_cancel.svg',     label: '행사 취소' },
}

// TODO: API 연동 시 제거
// message 규칙: 강조할 텍스트는 [대괄호]로 감쌈
export const MOCK_NOTIFICATIONS: NotiItem[] = [
  {
    id: '1',
    type: '행사초대',
    eventName: '2025 제주 썸머 페스티벌',
    message: '행사 초대장이 도착했습니다.\n초대 내용을 확인한 후 [1월 1일(월)]까지 참가 여부를 답변해 주세요.',
    date: '2025.12.18 15:34:59',
    isRead: false,
  },
  {
    id: '2',
    type: '행사초대마감임박',
    eventName: '2025 제주 썸머 페스티벌',
    message: '행사 초대 응답이 내일 마감됩니다.\n[오늘 23:59]까지 참가 여부를 답변해 주세요.',
    date: '2025.12.18 15:34:59',
    isRead: false,
  },
  {
    id: '3',
    type: '참가여부변경',
    eventName: '2025 제주 썸머 페스티벌',
    message: '행사 운영자가 참가 여부를 [불참](으)로 변경했습니다.',
    date: '2025.12.18 15:34:59',
    isRead: true,
  },
  {
    id: '4',
    type: '일정공유',
    eventName: '2025 제주 썸머 페스티벌',
    message: '행사 일정이 공유되었습니다. 참가 일정과 상세 정보를 확인해 주세요.',
    date: '2025.12.18 15:34:59',
    isRead: true,
  },
]

export const NOTI_FILTER_OPTIONS: NotiFilterOption[] = [
  { value: 'all', label: '전체 행사' },
  { value: '2025 제주 썸머 페스티벌', label: '2025 제주 썸머 페스티벌' },
  { value: '마노르블랑 동백꽃 감귤체험 축제', label: '마노르블랑 동백꽃 감귤체험 축제' },
]
