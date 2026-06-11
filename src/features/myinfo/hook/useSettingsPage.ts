import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { useAlertStore } from '@/shared/ui/alert.store'

/**
 * 설정 페이지 상태 관리 hook
 */
export const useSettingsPage = () => {
  const navigate = useNavigate()
  const { showAlert } = useAlertStore()

  // 권한 상태 (TODO: 실제 권한 상태로 교체 필요)
  const [locationPermission] = useState(true)
  const [realtimeStatusPermission] = useState(true)

  const handleNotificationSettingsClick = () => {
    navigate({ to: '/myinfo/settings/notifications' })
  }

  const handleLocationClick = async () => {
    await showAlert('위치 권한은 OS 설정에서 관리됩니다.')
  }

  const handleRealtimeStatusClick = async () => {
    await showAlert('실시간 현황 권한은 OS 설정에서 관리됩니다.')
  }

  const handleOrgWithdrawalClick = () => {
    navigate({ to: '/myinfo/settings/withdrawal' })
  }

  const handleTermsClick = () => {
    navigate({ to: '/myinfo/settings/terms' })
  }

  const handlePrivacyClick = () => {
    navigate({ to: '/myinfo/settings/privacy' })
  }

  const getPermissionText = (isAllowed: boolean) => isAllowed ? "허용" : "비허용"

  return {
    locationPermission,
    realtimeStatusPermission,
    handleNotificationSettingsClick,
    handleLocationClick,
    handleRealtimeStatusClick,
    handleOrgWithdrawalClick,
    handleTermsClick,
    handlePrivacyClick,
    getPermissionText,
  }
}
