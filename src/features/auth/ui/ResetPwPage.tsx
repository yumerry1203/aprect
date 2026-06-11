import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { FieldDescription } from '@/shared/ui/field'
import { PasswordRequirements } from '@/shared/ui/password-requirements'
import { useState } from "react"
import { BottomButtonLayout } from '@/shared/ui/bottom-button-layout'
import { Link } from '@tanstack/react-router'

/**
 * 비밀번호 재설정 페이지 컴포넌트
 */
export const ResetPwPage = () => {

  const [password, setPassword] = useState("")
  const [password2, setPassword2] = useState("")

  return (
    <BottomButtonLayout
      button={
        <Button
          size="lg"
          className="w-full rounded-none"          
        >
          <Link to="/auth/ResetPw" className="flex items-center justify-center w-full h-full ">
            비밀번호 재설정
          </Link>
        </Button>
      }
    >
      <div className="flex flex-col px-24 pt-40 pb-60">
        <div className="text-m-1">
          비밀번호를 재설정해 주세요
        </div>

        <div className="flex flex-col gap-16 mt-40">
            <div className="flex flex-col">
              <label
                htmlFor="verify"
                className="text-m-7 mb-8"
              >
                새 비밀번호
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
            <div className="flex flex-col gap-8">
              <label
                htmlFor="verify"
                className="text-m-7"
              >
                새 비밀번호 확인
              </label>
              <Input
                id="password2"
                value={password2}
                type="password"
                placeholder="영문, 숫자, 특수문자 조합 8-20자리"
                onChange={e => setPassword2(e.target.value)}
              />
              {password === password2 && password && (
                <div className="text-body-4 text-primary">비밀번호가 일치합니다.</div>
              )}
            </div>         
        </div>        
      </div>
    </BottomButtonLayout>
  )
}
ResetPwPage.displayName = "FindPwPage"
