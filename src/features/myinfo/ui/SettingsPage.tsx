import { ChevronRight } from "lucide-react"
import { Button } from "@/shared/ui/button"
import { useSettingsPage } from "@/features/myinfo/hook/useSettingsPage"

/**
 * 설정 페이지 컴포넌트
 */
export const SettingsPage = () => {
  const {
    locationPermission,
    realtimeStatusPermission,
    handleNotificationSettingsClick,
    handleLocationClick,
    handleRealtimeStatusClick,
    handleOrgWithdrawalClick,
    handleTermsClick,
    handlePrivacyClick,
    getPermissionText,
  } = useSettingsPage()

  return (
    <div className="bg-muted h-full">
      <div className="p-24 max-w-[44rem] mx-auto space-y-40">
        {/* 알림 섹션 */}
        <div className="space-y-16">
          <div className="text-m-4">알림</div>
          <div className="bg-background rounded-lg">
            <Button
              variant="ghost"
              onClick={handleNotificationSettingsClick}
              className="w-full h-60 justify-between px-24"
            >
              <span className="text-m-7">알림 설정</span>
              <ChevronRight className="w-20 h-20" />
            </Button>
          </div>
        </div>

        {/* 권한 섹션 */}
        <div className="space-y-16">
          <div className="text-m-4">권한</div>
          <div className="bg-background rounded-lg">
            <Button
              variant="ghost"
              onClick={handleLocationClick}
              className="w-full h-60 justify-between px-24 border-b border-input"
            >
              <span className="text-m-7">위치</span>
              <div className="flex items-center gap-8">
                <span className="text-m-9 text-primary-100">{getPermissionText(locationPermission)}</span>
                <ChevronRight className="w-20 h-20" />
              </div>
            </Button>
            <Button
              variant="ghost"
              onClick={handleRealtimeStatusClick}
              className="w-full h-60 justify-between px-24"
            >
              <span className="text-m-7">실시간 현황</span>
              <div className="flex items-center gap-8">
                <span className="text-m-9 text-primary-100">{getPermissionText(realtimeStatusPermission)}</span>
                <ChevronRight className="w-20 h-20" />
              </div>
            </Button>
          </div>
        </div>

        {/* 기타 섹션 */}
        <div className="space-y-16">
          <div className="text-m-4">기타</div>
          <div className="bg-background rounded-lg">
            <Button
              variant="ghost"
              onClick={handleOrgWithdrawalClick}
              className="w-full h-60 justify-between px-24 border-b border-input"
            >
              <span className="text-m-7">조직 탈퇴 신청</span>
              <ChevronRight className="w-20 h-20" />
            </Button>
            <Button
              variant="ghost"
              onClick={handleTermsClick}
              className="w-full h-60 justify-between px-24 border-b border-input"
            >
              <span className="text-m-7">서비스 이용약관</span>
              <ChevronRight className="w-20 h-20" />
            </Button>
            <Button
              variant="ghost"
              onClick={handlePrivacyClick}
              className="w-full h-60 justify-between px-24"
            >
              <span className="text-m-7">개인정보처리 방침</span>
              <ChevronRight className="w-20 h-20" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

SettingsPage.displayName = "SettingsPage"