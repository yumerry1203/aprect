import { Button } from '@/shared/ui/button'
import { useState } from "react"
import { BottomButtonLayout } from '@/shared/ui/bottom-button-layout'
import { Link } from '@tanstack/react-router'
import { Radio } from '@/shared/ui/Radio'

/**
 * 아이디 선택 페이지 컴포넌트
 */
export const SelectIdForm = () => {
  const RadioCardItem = [
    {
      value :'1',
      label : 'rlfehddl2@mail.com',
      description : '가입일  2025.12.15'
    },
    {
      value :'2',
      label : 'rlfehddl2@mail.com',
      description : '가입일  2025.12.15'
    }
  ]
  const [value, setValue] = useState("")

  return (
    <BottomButtonLayout
      button={
        <Button
          size="lg"
          className="w-full rounded-none"          
        >
          <Link to="/" className="flex items-center justify-center w-full h-full ">
            로그인
          </Link>
        </Button>
      }
    >
      <div className="flex flex-col px-24 pt-40 pb-60">
        <div className="text-m-1">
          가입하신 아이디를 확인한 후<br />
          로그인해 주세요
        </div>       
        <Radio
          value={value}
          onChange={setValue}
          items={RadioCardItem}
          variant='list'
          className="mt-48"
        />        
      </div>
    </BottomButtonLayout>
  )
}

SelectIdForm.displayName = "SelectIdForm"