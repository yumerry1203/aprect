import { useNavigate } from '@tanstack/react-router'
import type { RouteLayoutConfig } from '@/shared/ui/AppLayout'
import { MOCK_EVENTS } from '@/features/events/model/eventDetail.mock'
import type { Event } from  '@/features/events/model/eventDetail.type'
import { useState } from 'react'
import type { AttendanceStatus } from '@/features/events/ui/AttendanceResponseCard'
import { useAlertStore } from '@/shared/ui/alert.store'

/**
 * EventDetailPage의 layout config를 반환하는 hook
 */
export const useEventDetailLayoutConfig = (_id: string): { layout: RouteLayoutConfig } => {
  return {
    layout: {
      type: 'detail',
      title: '행사 상세',
      showBottomNav: true,
    }
  }
}

/**
 * 행사 데이터 가져오기
 */
export const getEventData = (id: string): Event | undefined => {
  return MOCK_EVENTS.find(event => event.id === id) || MOCK_EVENTS[0]
}

export const useEventDetail = (id:string) => {
  const navigate = useNavigate()
  const { showConfirm } = useAlertStore()
  const event = getEventData(id)

  /**
   * 참여 여부에 따른 UI
   */
  const toAttendanceStatus = (status: string | undefined): AttendanceStatus => {
    if (status === 'accepted' || status === 'declined' || status === 'pending') {
      return status
    }
    return 'pending'
  }
  const [status, setStatus] = useState<AttendanceStatus>(toAttendanceStatus(event?.participationStatus))

  /**
   * 참가 상태 변경
   * accepted → declined: 확인 팝업 후 변경
   * declined → accepted: 바로 변경
   */
  const handleChangeStatus = async () => {
    if (status === 'accepted') {
      const confirmed = await showConfirm({
        title: '참가 상태를 불참으로\n변경하시겠습니까?',
        description: '불참으로 변경하면 선택한 단체복 정보와\n옵션일정 정보가 있는 경우\n해당 정보는 모두 삭제됩니다.',
        confirmText: '변경',
        cancelText: '취소',
      })
      if (!confirmed) return
    }
    setStatus(prev => prev === 'accepted' ? 'declined' : 'accepted')
  }

  /**
   * 일정 상세 페이지 이동
   */
  const navigateToScheduleDetail = (scheduleId: string = '1') => {
    navigate({
      to: '/events/$id/schedule/$scheduleId' as any,
      params: { id, scheduleId } as any
    })
  }

  return {
    event,
    status,
    setStatus,
    handleChangeStatus,
    navigateToScheduleDetail
  }
}