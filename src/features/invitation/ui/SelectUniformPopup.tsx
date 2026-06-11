"use client"
import { Popup } from "@/shared/ui/popup"
import { Radio } from '@/shared/ui/Radio'
import { useState } from "react"
import { SelectOptionPopup } from '@/features/invitation/ui/SelectOptionPopup'

export interface UniformPopupProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

/**
 * 결과 팝업
 */

export const SelectUniformPopup = ({
  open,
  onOpenChange,
}: UniformPopupProps ) => {
  const [value, setValue] = useState("")
  const [openPopup, setOpenPopup] = useState(false)
  const [openOptionPopup, setOpenOptionPopup] = useState(false)
  const RadioCardItem = [
    {
      value :'1',
      label : 'L (100)',
    },
    {
      value :'2',
      label : 'M (95)',
    },
    {
      value :'3',
      label : 'S (90)',
    }
  ]
  return (<>
    <Popup
      open={open}
      onOpenChange={onOpenChange}
      confirmText='선택 완료'
      onConfirm={() => setOpenOptionPopup(true)}
      height="auto"
      variant="default"
      footerVariant="rounded-none"
      showClose={true}
      title="단체복 사이즈"
    >
      <div className="px-24 pt-40 pb-60">
        <div className="text-m-1">
          단체복 사이즈를<br />
          선택해주세요
        </div>
        <div className="flex itmes-center px-20 py-8 bg-primary-10 rounded-lg mt-24">
          <img src="/images/icons/icon_today.svg" alt="일정" />
          <div className="text-m-8 ml-8">선택 마감일</div>
          <div className="text-m-7 ml-16">1월 20일 (일요일)</div>
        </div>
        <Radio
          value={value}
          onChange={setValue}
          items={RadioCardItem}
          variant='list'
          className="mt-48"
        /> 
        <div 
          className="text-body-4 text-gray-3 underline underline-offset-2 mt-32 text-center"
          onClick={() => setOpenPopup(true)}  
          >
          나중에 선택하면 안되나요?
        </div>
      </div>
    </Popup>
    <Popup
      open={openPopup}
      onOpenChange={setOpenPopup}
      title="나중에 선택하면 안되나요?"
      variant="half"
      confirmText="확인"
      height="auto"
      onConfirm={() => setOpenPopup(false)}
    >
      <div className="px-24 pt-16">
        <img src="/images/common/img_event_tab.png" alt="남성" className="w-full" />
        <p className="text-m-8 mt-24 text-foreground">
          선택 마감일 전까지는 [x] 버튼을 눌러 나가셔도 괜찮아요. 이후에도 <div className="text-m-6 inline">[행사 → 준비 중 행사]</div> 메뉴에서 
          단체복 사이즈를 다시 선택하실 수 있어요. 단, <div className="text-m-6 inline">마감일 이후에는 선택이 불가능</div>하니 기한 내에 꼭 선택해 주세요.
        </p>
      </div>
    </Popup>
    <SelectOptionPopup 
      open={openOptionPopup}
      onOpenChange={setOpenOptionPopup}
    />
    </>
  ) 
}
SelectUniformPopup.displayName = 'SelectUniformPopup'
