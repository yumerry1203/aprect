import { useState, useMemo, useEffect } from 'react'
import { useNavigate } from '@tanstack/react-router'
import {
  MOCK_NOTIFICATIONS,
  NOTI_FILTER_OPTIONS,
} from '../model/noti.mock'

/**
 * 알림 페이지 상태 관리 hook
 *
 * [스켈레톤 정책] 데이터 로딩 300ms 이상 시 NotiPageSkeleton 노출
 * - isLoading: true → NotiPageSkeleton 표시
 * - isLoading: false → 실제 콘텐츠 표시
 * (현재는 mock 지연으로 시뮬레이션, 실제 API 연결 시 교체)
 */
export const useNotiPage = () => {
  const navigate = useNavigate()

  // ── 로딩 상태 ─────────────────────────────────────────
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // TODO: 실제 API 호출로 교체
    // 현재는 mock 데이터 지연 시뮬레이션 (300ms)
    const timer = setTimeout(() => setIsLoading(false), 600)
    return () => clearTimeout(timer)
  }, [])

  // ── 필터 ──────────────────────────────────────────────
  const [filter, setFilter] = useState('all')
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [pendingFilter, setPendingFilter] = useState('all')

  const filteredNotifications = useMemo(() => {
    if (filter === 'all') return MOCK_NOTIFICATIONS
    return MOCK_NOTIFICATIONS.filter((noti) => noti.eventName === filter)
  }, [filter])

  // 필터 버튼 클릭 → 팝업 열기, 현재 필터로 임시값 초기화
  const handleFilterButtonClick = () => {
    setPendingFilter(filter)
    setIsFilterOpen(true)
  }

  // 팝업 내 라디오 선택
  const handlePendingFilterChange = (value: string) => {
    setPendingFilter(value)
  }

  // 확인 버튼 → 필터 적용 후 팝업 닫기
  const handleFilterConfirm = () => {
    setFilter(pendingFilter)
    setIsFilterOpen(false)
  }

  // TODO: 실제 상세 페이지 경로 연결
  const handleDetailClick = (id: string) => {
    navigate({ to: '/events/$id', params: { id } })
  }

  return {
    isLoading,
    filter,
    filterOptions: NOTI_FILTER_OPTIONS,
    notifications: filteredNotifications,
    isFilterOpen,
    pendingFilter,
    setIsFilterOpen,
    handleFilterButtonClick,
    handlePendingFilterChange,
    handleFilterConfirm,
    handleDetailClick,
  }
}
