import { Switch } from '@/shared/ui/switch'
import { useNotificationSettings } from '@/features/myinfo/hook/useNotificationSettings'

/**
 * 알림설정 페이지 컴포넌트
 */
export const NotificationSettingsPage = () => {
  const {
    promotionEnabled,
    setPromotionEnabled,
    appPushEnabled,
    setAppPushEnabled,
    smsEnabled,
    setSmsEnabled,
    emailEnabled,
    setEmailEnabled,
  } = useNotificationSettings()

  return (
    <div className="p-24">
      <div className="text-m-4">알림 목록</div> 

      {/* 프로모션/이벤트 알림 수신 */}
      <div className="flex items-center justify-between mt-24">
        <span className="text-m-7">프로모션/이벤트 알림 수신</span>
        <Switch
          checked={promotionEnabled}
          onChange={(e) => setPromotionEnabled(e.target.checked)}
        />
      </div>

      {/* 정보 박스 */}
      <div className="flex items-start gap-4 px-12 py-8 mt-24 bg-muted rounded-lg">
        <img
          src="/images/common/icon_tooltip_gray.svg"
          alt="정보"
          className="w-24 h-24 shrink-0"
        />
        <span className="text-m-11 text-gray-2">
          행사 관련 알림은 수신 설정에 상관없이 발송됩니다.
        </span>
      </div>

      {/* 구분선 */}
      <div className="h-1 bg-[#E2E8F0] mt-40 mb-40" />

      {/* 알림 설정 */}
      <div className="space-y-24">
        <div className="text-m-4">알림 설정</div>
        {/* 앱 푸시 */}
        <div className="flex items-center justify-between">
          <span className="text-m-7">앱 푸시</span> 
          <Switch
            checked={appPushEnabled}
            onChange={(e) => setAppPushEnabled(e.target.checked)}
          />
        </div>

        {/* 문자(SMS/LMS) */}
        <div className="flex items-center justify-between">
          <span className="text-m-7">문자(SMS/LMS)</span>
          <Switch
            checked={smsEnabled}
            onChange={(e) => setSmsEnabled(e.target.checked)}
          />
        </div>

        {/* 이메일 */}
        <div className="flex items-center justify-between">
          <span className="text-m-7">이메일</span>
          <Switch
            checked={emailEnabled}
            onChange={(e) => setEmailEnabled(e.target.checked)}
          />
        </div>
      </div>
    </div>
  )
}

NotificationSettingsPage.displayName = "NotificationSettingsPage"