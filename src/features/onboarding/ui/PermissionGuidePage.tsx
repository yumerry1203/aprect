import { Button } from '@/shared/ui/button'

interface PermissionGuidePageProps {
  onConfirm: () => void
}

export const PermissionGuidePage = ({ onConfirm }: PermissionGuidePageProps) => {
  return (
    <div className="w-screen min-h-screen bg-background flex justify-center">
      <div className="w-full max-w-[600px] min-h-screen flex flex-col">
        <div className="px-24 pt-80 pb-24">
          <div className="text-m-2">
            OOO 서비스를
            <br />
            안전하고 편리하게 이용하기 위해
            <br />
            <span className="text-primary-100">아래 접근 권한을 허용</span>
            해 주세요.
          </div>

          <div className="mt-60 space-y-20">
            <div className="flex gap-16">
              <div className="shrink-0 w-56 h-56 rounded-full bg-muted flex items-center justify-center">
                <img src="/images/icons/icon_alram.svg" alt=""/>
              </div>
              <div>
                <div className="text-m-6">알림</div>
                <div className="text-m-8 text-gray-2 mt-4">
                  OOO 서비스 내 행사 알림메시지를
                  <br />
                  수신하는데 사용
                </div>
              </div>
            </div>

            <div className="flex gap-16">
              <div className="shrink-0 w-56 h-56 rounded-full bg-muted flex items-center justify-center">
                <img src="/images/icons/icon_place.svg" alt=""/>
              </div>
              <div>
                <div className="text-m-6">위치 (선택)</div>
                <div className="text-m-8 text-gray-2 mt-4">행사 세부 일정 위치 정보 지도 보기</div>
              </div>
            </div>
          </div>

          <div className="h-1 bg-input mt-40" />
          <div className="text-m-11 text-gray-3 mt-24 space-y-8">
            <div>- 기종별로 선택적 접근 권한 항목이 상이할 수 있습니다.</div>
            <div>- 접근 권한에 동의하지 않아도 서비스를 이용할 수 있으나 일부 기능 사용에 제한이 있을 수 있습니다.</div>
          </div>
        </div>
        <div className="mt-auto">
          <Button size="lg" className="w-full mt-24 rounded-none" onClick={onConfirm}>
            확인
          </Button>
        </div>
      </div>
    </div>
  )
}

PermissionGuidePage.displayName = 'PermissionGuidePage'
