import { Button } from "@/shared/ui/button"
import { Badge } from "@/shared/ui/badge"
import { ChevronRight } from "lucide-react"
import { useMyInfoPage } from "@/features/myinfo/hook/useMyInfoPage"

/**
 * 내 정보 페이지 컴포넌트
 */
export const MyInfoPage = () => {
  const {
    myInfo,
    handleProfileClick,
    handleOrgChangeClick,
    handleLogoutClick,
    getRoleBadgeVariant,
  } = useMyInfoPage()

  return (
    <div className="pt-8 h-full flex flex-col">
      {/* 사용자 프로필 섹션 */}
      <div className="bg-[#CFF3ED] p-24 pb-0 space-y-40">
        <div className="flex flex-col">
          <div className="flex justify-between mb-8">
            <div className="text-m-2 mb-8">{myInfo.userName} 님</div>
            <Button
              variant="muted"
              size="sm"
              onClick={handleProfileClick} 
            >
              프로필 조회
            </Button>
          </div>
          <div className="flex items-center gap-8">
            <img
              src="/images/icons/icon_msg.svg"
              alt="이메일"
              className="w-16 h-16"
            />
            <span className="text-m-11 text-gray-2">{myInfo.userEmail}</span>
          </div>
        </div>

        {/* 조직 카드 */}
        <div className="bg-primary-gradient rounded-t-[1.6rem] px-24 pt-20 pb-30 flex items-start justify-between gap-8">
          <div className="text-m-4 text-white">{myInfo.organizationName}</div>  
          <Badge variant={getRoleBadgeVariant(myInfo.organizationRole)} className="shrink-0">
            {myInfo.organizationRole}
          </Badge>
        </div> 
      </div>

      <div className="px-24 pt-35 pb-40 flex flex-col justify-between h-full relative">
        {/* 원형 요소: 조직 카드와 동일한 넓이의 그라데이션을 원형으로 clip */}
        <div
          className="bg-primary-gradient !absolute -top-29 left-0 right-0 h-40"
          style={{
            clipPath: 'circle(20px at 50% 50%)',
          }}
        />

        <div className="space-y-24">
          {/* 행사 통계 섹션 */}
          <div className="bg-[#EFFAF9] rounded-[1.6rem] p-20 flex">
            {/* 초대 행사 */}
            <div className="flex-1 flex flex-col items-center">
              <img
                src="/images/icons/icon_event_user.svg"
                alt="초대 행사"
                className="w-32 h-32"
              />
              <div className="text-m-11 text-gray-2 text-center mt-12">초대 행사</div>
              <div className="text-title-3">{myInfo.eventInvited}</div>
            </div>

            {/* 구분선 */}
            <div className="w-px h-80 bg-input mx-12" />

            {/* 참여 행사 */}
            <div className="flex-1 flex flex-col items-center">
              <img
                src="/images/icons/icon_event_user.svg"
                alt="참여 행사"
                className="w-32 h-32"
              />
              <div className="text-m-11 text-gray-2 text-center mt-12">참여 행사</div>
              <div className="text-title-3">{myInfo.eventParticipated}</div>
            </div>

            {/* 구분선 */}
            <div className="w-px h-80 bg-input mx-12" />

            {/* 불참 행사 */}
            <div className="flex-1 flex flex-col items-center">
              <img
                src="/images/icons/icon_event_user.svg"
                alt="불참 행사"
                className="w-32 h-32"
              />
              <div className="text-m-11 text-gray-2 text-center mt-12">불참 행사</div>
              <div className="text-title-3">{myInfo.eventAbsent}</div>
            </div>
          </div>

          {/* 조직 변경 버튼 */}
          <Button
            variant="ghost"
            onClick={handleOrgChangeClick}
            className="w-full h-60 justify-between px-24 bg-background border border-input rounded-lg"
          >
            <span className="text-m-7">조직 변경</span>
            <ChevronRight className="w-20 h-20" />
          </Button>
        </div>

        {/* 하단 링크 */}
        <div className="flex items-center justify-center gap-16">
          <button
            type="button"
            onClick={handleLogoutClick}
            className="text-m-10 text-gray-3 underline"
          >
            로그아웃
          </button>
          <div className="w-px h-24 bg-input" />
          <div className="text-m-10 text-gray-4">앱 버전 1.0.0</div>
        </div>
      </div>
    </div>
  )
}

MyInfoPage.displayName = "MyInfoPage"
