import { Button } from "@/shared/ui/button"
import { Input } from "@/shared/ui/input"
import { RadioCardGroup, type RadioCardItem } from "@/shared/ui/radio-card"
import { Field, FieldLabel, FieldDescription } from "@/shared/ui/field"
import { useProfileEditPage } from "@/features/myinfo/hook/useProfileEditPage"

/**
 * 성별 선택 아이템
 */
const GENDER_ITEMS: RadioCardItem[] = [
  {
    value: 'male',
    label: '남성',
    icon: <img src="/images/common/icon_male.svg" alt="남성" className="w-32 h-32" />,
    iconActive: <img src="/images/common/icon_male_color.svg" alt="남성" className="w-32 h-32" />,
  },
  {
    value: 'female',
    label: '여성',
    icon: <img src="/images/common/icon_female.svg" alt="여성" className="w-32 h-32" />,
    iconActive: <img src="/images/common/icon_female_color.svg" alt="여성" className="w-32 h-32" />,
  },
]

/**
 * 프로필 수정 페이지 컴포넌트
 */
export const ProfileEditPage = () => {
  const {
    formData,
    hasChanges,
    handleNameChange,
    handleGenderChange,
    handlePhoneChangeClick,
    handleConfirmClick,
  } = useProfileEditPage()

  return (
    <>
      <div className="p-24 pb-60 space-y-40">
        {/* 기본 정보 섹션 */}
        <div className="space-y-24">
          <div className="text-m-4">기본 정보</div>

          <div className="space-y-24">
            {/* 이름 */}
            <Field>
              <FieldLabel>이름</FieldLabel>
              <Input
                type="text"
                value={formData.name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="2자 ~ 15자 입력"
                maxLength={15}
              />
            </Field>

            {/* 이메일 */}
            <Field>
              <FieldLabel>이메일</FieldLabel>
              <Input
                type="email"
                value={formData.email}
                disabled
              />
              <FieldDescription>
                이메일 주소는 ID로, 변경이 불가합니다.
              </FieldDescription>
            </Field>

            {/* 휴대전화번호 */}
            <Field>
              <FieldLabel>휴대전화번호</FieldLabel>
              <Input
                type="tel"
                value={formData.phone}
                readOnly
              />
              <Button
                variant="common"
                size="lg"
                onClick={handlePhoneChangeClick}
                className="mt-8"
              >
                변경
              </Button>
            </Field>

            {/* 성별 */}
            <Field>
              <FieldLabel>성별</FieldLabel>
              <RadioCardGroup
                items={GENDER_ITEMS}
                value={formData.gender}
                onChange={handleGenderChange}
                columns={2}
              />
            </Field>
          </div>
        </div>
      </div>

      {/* 하단 확인 버튼 */}
      <div className="sticky bottom-0 safe-area-bottom">
        <Button
          variant="default"
          size="lg"
          className="w-full rounded-none"
          onClick={handleConfirmClick}
          disabled={!hasChanges}
        >
          확인
        </Button>
      </div>
    </>
  )
}

ProfileEditPage.displayName = "ProfileEditPage"