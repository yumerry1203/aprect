import { Button } from "@/shared/ui/button"
import { useProfilePage } from "@/features/myinfo/hook/useProfilePage"

/**
 * 프로필 정보 필드 컴포넌트
 */
interface ProfileFieldProps {
  label: string
  value?: string | React.ReactNode
  action?: React.ReactNode
  showBorder?: boolean
}

const ProfileField = ({ label, value, action}: ProfileFieldProps) => (
  <div className={`flex items-center justify-between`}>
    <div className="text-m-7 text-gray-3">{label}</div>
    {value && <div className="text-m-6">{value}</div>}
    {action && <div>{action}</div>}
  </div>
)

/**
 * 프로필 조회 페이지 컴포넌트
 */
export const ProfilePage = () => {
  const { profileInfo, handleEditClick, handlePasswordChangeClick } = useProfilePage()

  return (
    <div className="h-full p-24 pb-36 space-y-40 overflow-y-auto">
      {/* 기본 정보 섹션 */}
      <div className="space-y-24" >
        <div className="text-m-4">기본 정보</div>
        <div className="space-y-16">
          <ProfileField label="이름" value={profileInfo.name} />
          <ProfileField label="이메일 주소(ID)" value={profileInfo.email} />
          <ProfileField label="휴대전화번호" value={profileInfo.phone} />
          <ProfileField label="성별" value={profileInfo.gender} />
          <ProfileField
            label="비밀번호"
            action={
              <button
                type="button"
                onClick={handlePasswordChangeClick}
                className="text-m-6 text-primary-100 underline"
              >
                변경하기
              </button>
            }
            showBorder={false}
          />
        </div>
        <Button
          variant="common"
          size="default"
          onClick={handleEditClick} 
          className="w-full h-48"
        >
          수정
        </Button>
      </div>

      {/* 구분선 */}
      <div className="h-1 bg-input" />

      {/* 소속 조직 정보 섹션 */}
      <div className="space-y-24">
        <div className="text-m-4">소속 조직 정보</div>
        <div className="space-y-16">
          <ProfileField label="부서" value={profileInfo.department} />
          <ProfileField label="직급" value={profileInfo.position} />
          <ProfileField label="직책" value={profileInfo.role} showBorder={false} />
        </div>
      </div>
    </div>
  )
}

ProfilePage.displayName = "ProfilePage" 