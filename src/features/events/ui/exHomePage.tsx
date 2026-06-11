import { useState, useCallback } from "react"
import { Button } from "@/shared/ui/button"
import { Popup } from "@/shared/ui/popup"
import { useAlertStore } from "@/shared/ui/alert.store"
import { useToastStore } from "@/shared/ui/toast.store"
type PopupType = 'default' | 'half' | 'custom'

/**
 * 인증 후 첫 페이지 (TODAY) 컴포넌트
 * 오늘 예정된 행사/일정 요약
 */
export const HomePage = () => {
  const { showConfirm } = useAlertStore()
  const toast = useToastStore()
  const [openPopups, setOpenPopups] = useState<Record<PopupType, boolean>>({
    default: false,
    half: false,
    custom: false,
  })

  const openPopup = useCallback((type: PopupType) => {
    setOpenPopups(prev => ({ ...prev, [type]: true }))
  }, [])

  const closePopup = useCallback((type: PopupType) => {
    setOpenPopups(prev => ({ ...prev, [type]: false }))
  }, [])

  const handleOpenPopup = useCallback(() => {
    openPopup('default') 
  }, [openPopup])

  const handleOpenHalfPopup = useCallback(() => {
    openPopup('half')
  }, [openPopup])

  const handleOpenCustomPopup = useCallback(() => {
    openPopup('custom') 
  }, [openPopup])

  const handleOpenAlertDialog = useCallback(async () => {
    const result = await showConfirm({
      title: "조직 선택을 그만두면 로그아웃 됩니다.",
      description: "로그아웃하고 로그인 화면으로 이동하시겠습니까?",
      confirmText: "예",
      cancelText: "아니오",
    })
    if (result) {
      console.log('Alert 확인 클릭')
    } else {
      console.log('Alert 취소 클릭')
    }
  }, [showConfirm])

  const handleOpenAlertConfirmOnly = useCallback(async () => {
    await showConfirm({
      title: "비밀번호 변경이 완료되었습니다.\n다시 로그인해 주세요.",
      confirmText: "확인",
    })
    console.log('Alert 확인만 클릭')
  }, [showConfirm])

  const handleConfirm = useCallback(() => {
    console.log('확인 클릭')
    closePopup('default')
    closePopup('custom')
  }, [closePopup])

  const handleCancel = useCallback(() => {
    console.log('취소 클릭')
    closePopup('default')
  }, [closePopup])

  const handleCustomConfirm = useCallback(() => {
    console.log('커스텀 확인 클릭')
    closePopup('custom')
  }, [closePopup])

  const handleDefaultPopupChange = useCallback((open: boolean) => {
    setOpenPopups(prev => ({ ...prev, default: open }))
  }, [])

  const handleHalfPopupChange = useCallback((open: boolean) => {
    setOpenPopups(prev => ({ ...prev, half: open }))
  }, [])

  const handleCustomPopupChange = useCallback((open: boolean) => {
    setOpenPopups(prev => ({ ...prev, custom: open }))
  }, [])

  const handleShowToast = useCallback(() => {
    toast.success('인증이 완료되었습니다.')
  }, [toast])

  return (
    <div className="flex flex-col gap-4 p-24">
      <div className="space-y-4 flex flex-col">
        <Button variant="common" size="default" onClick={handleOpenPopup}>
          전체 팝업
        </Button>
        <Button variant="common" size="default" onClick={handleOpenHalfPopup}>
          Half 팝업
        </Button>
        <Button variant="common" size="default" onClick={handleOpenCustomPopup}>
          전체 팝업(버튼 변형 및 close 버튼 표시 안함)
        </Button>
        <Button variant="common" size="default" onClick={handleOpenAlertDialog}>
          Alert(확인/취소 버튼 모두 표시) - useAlertStore
        </Button>
        <Button variant="common" size="default" onClick={handleOpenAlertConfirmOnly}>
          Alert(확인 버튼만 표시) - useAlertStore
        </Button>
        <Button variant="common" size="default" onClick={handleShowToast}>
          Toast 표시
        </Button>
        <br/> 
      </div>
 
      {/* Default 타입: 취소/확인 버튼 모두 표시 */}
      <Popup
        open={openPopups.default}
        onOpenChange={handleDefaultPopupChange}
        title="초대장 도착"
        variant="default"
        confirmText="참가할게요"
        cancelText="불참할게요"
        onCancel={handleCancel}
        onConfirm={handleConfirm}
      >
        <p className="text-m-4 text-foreground">전체팝업</p>
      </Popup>

      {/* Half 타입: 확인 버튼만 표시 */}
      <Popup
        open={openPopups.half}
        onOpenChange={handleHalfPopupChange}
        title="나중에 선택하면 안되나요?"
        variant="half"
        confirmText="확인"
        onConfirm={handleConfirm}
        height="414px"
      >
        <p className="text-m-4 text-foreground">Half 팝업</p>
      </Popup>

      {/* 커스텀 타입: 헤더 없음 및 푸터 변형 */}
      <Popup
        open={openPopups.custom}
        onOpenChange={handleCustomPopupChange}
        variant="default"
        confirmText="확인"
        onConfirm={handleCustomConfirm}
        showHeader={false}
        footerVariant="rounded-none"
      >
        <p className="text-m-4 text-foreground">헤더 표시안함 및 푸터 변형(둥근 모서리 없음)</p>
      </Popup>
    </div>
  )
}

HomePage.displayName = "HomePage"
 