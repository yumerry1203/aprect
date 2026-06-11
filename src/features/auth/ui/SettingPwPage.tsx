import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { FieldDescription } from '@/shared/ui/field'
import { PasswordRequirements } from '@/shared/ui/password-requirements'
import { useState } from "react"
import { BottomButtonLayout } from '@/shared/ui/bottom-button-layout'
import { ResultPopup } from '@/features/invitation/ui/ResultPopup'

/**
 * 비밀번호 설정 페이지 컴포넌트
 */
export const SettingPwPage = () => {

  const [password, setPassword] = useState("")
  const [resultOpen, setResultOpen] = useState(false)

  return (
    <BottomButtonLayout
      button={
        <Button
          size="lg"
          className="w-full rounded-none"
          onClick={() => setResultOpen(true)}
        >
          회원가입 완료
        </Button>
      }
    >
      <div className="flex flex-col px-24 pt-40 pb-60">
        <div className="text-m-1">
          비밀번호를 설정해 주세요
        </div>

        <div className="flex flex-col gap-16 mt-40">
          <div className="flex flex-col gap-8">
            <label
              htmlFor="verify"
              className="text-m-7"
            >
              비밀번호
            </label>
            <Input
              id="password"
              value={password}
              type="password"
              placeholder="영문, 숫자, 특수문자 조합 8-20자리"
              onChange={e => setPassword(e.target.value)}
            />
            <FieldDescription>
              <PasswordRequirements password={password} />
            </FieldDescription>                  
          </div>               
        </div>        
      </div>
      <ResultPopup
        open={resultOpen}
        onOpenChange={setResultOpen}
        variant='signup'
        onConfirm={async () => {
        }}
      />
    </BottomButtonLayout>
  )
}
SettingPwPage.displayName = "SettingPwPage"
