import { Button } from "@/shared/ui/button"
import { Input } from "@/shared/ui/input"
import { Field, FieldLabel, FieldError, FieldSuccess } from "@/shared/ui/field"
import { PasswordRequirements } from "@/shared/ui/password-requirements"
import { usePasswordChangePage } from "@/features/myinfo/hook/usePasswordChangePage"

/**
 * 비밀번호 변경 페이지 컴포넌트
 */
export const PasswordChangePage = () => {
  const {
    formData,
    existingPassword,
    currentPasswordValidation,
    confirmPasswordValidation,
    isChangeButtonEnabled,
    handleCurrentPasswordChange,
    handleNewPasswordChange,
    handleConfirmPasswordChange,
    handleChangeClick,
  } = usePasswordChangePage()

  return (
    <>
      <div className="p-24 pb-60 pt-40 h-full">
        <div className="text-m-1 mb-40">비밀번호를 변경해 주세요</div>

        {/* 현재 비밀번호 */}
        <Field className="mb-40">
          <FieldLabel>현재 비밀번호</FieldLabel>
          <Input
            type="password"
            value={formData.currentPassword}
            onChange={(e) => handleCurrentPasswordChange(e.target.value)}
            placeholder="사용 중인 비밀번호를 입력해 주세요"
            error={currentPasswordValidation.isValid === false && currentPasswordValidation.message !== null}
          />
          {currentPasswordValidation.message &&
            (currentPasswordValidation.isValid ? (
              <FieldSuccess>{currentPasswordValidation.message}</FieldSuccess>
            ) : (
              <FieldError>{currentPasswordValidation.message}</FieldError>
            ))}
        </Field>

        {/* 새 비밀번호 */}
        <Field className="mb-16">
          <FieldLabel>새 비밀번호</FieldLabel>
          <Input
            type="password"
            value={formData.newPassword}
            onChange={(e) => handleNewPasswordChange(e.target.value)}
            placeholder="영문, 숫자, 특수문자 조합 8-20자리"
          />
          <div className="mt-8">
            <PasswordRequirements
              password={formData.newPassword}
              currentPassword={existingPassword}
            />
          </div>
        </Field>

        {/* 새 비밀번호 확인 */}
        <Field>
          <FieldLabel>새 비밀번호 확인</FieldLabel>
          <Input
            type="password"
            value={formData.confirmPassword}
            onChange={(e) => handleConfirmPasswordChange(e.target.value)}
            placeholder="새 비밀번호를 다시 확인해 주세요"
            error={confirmPasswordValidation.isValid === false && confirmPasswordValidation.message !== null}
          />
          {confirmPasswordValidation.message &&
            (confirmPasswordValidation.isValid ? (
              <FieldSuccess>{confirmPasswordValidation.message}</FieldSuccess>
            ) : (
              <FieldError>{confirmPasswordValidation.message}</FieldError>
            ))}
        </Field>
      </div>

      {/* 하단 변경 버튼 */}
      <div className="sticky bottom-0 safe-area-bottom">
        <Button
          variant={isChangeButtonEnabled ? 'default' : 'muted'}
          size="lg"
          className="w-full rounded-none"
          onClick={handleChangeClick}
          disabled={!isChangeButtonEnabled}
        >
          변경
        </Button>
      </div>
    </>
  )
}

PasswordChangePage.displayName = "PasswordChangePage"
