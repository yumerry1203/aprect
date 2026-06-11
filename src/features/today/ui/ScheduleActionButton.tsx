import { cn } from '@/shared/lib/utils'
import { Button } from '@/shared/ui/button'
import { Popup } from "@/shared/ui/popup"
import { useState } from "react"
import { ComboBox } from '@/shared/ui/ComboBox'
import { Badge } from '@/shared/ui/badge'
import { ROOM_INFORMATION } from  '@/features/events/model/eventDetail.mock.ts'

/**
 * Today Button 컴포넌트
 */

interface ScheduleActionButtonProps {
  className?:string
}

export const ScheduleActionButton = ({className}:ScheduleActionButtonProps) => {
  const [openType, setOpenType] = useState<null | 'uniform' | 'room' >(null)
  const [value, setValue] = useState('')

  const ButtonItems = [
    { 
      to: '/events', 
      iconOn: '/images/icons/icon_bus_active.svg', 
      iconOff: '/images/icons/icon_bus.svg', 
      label: '교통' ,
      type:'transport'
    },
    { 
      to: '/home', 
      iconOn: '/images/icons/icon_room_active.svg', 
      iconOff: '/images/icons/icon_room.svg', 
      label: '객실', 
      type:'room'
    },
    { 
      to: '/noti', 
      iconOn: '/images/icons/icon_uniform_active.svg', 
      iconOff: '/images/icons/icon_uniform.svg', 
      label: '단체복',
      type:'uniform', 
    },
    { 
      to: '/myinfo', 
      iconOn: '/images/icons/icon_course_active.svg', 
      iconOff: '/images/icons/icon_course.svg', 
      label: '코스' ,
      type:'course', 
    },
  ]
  return (
    <>
      <div className={cn("flex justify-between items-center border border-input rounded-[8px]", className)}>
        {ButtonItems.map((item) => (<>
          <Button
            key={item.label}
            variant="ghost"
            className="flex flex-col flex-1 items-center px-0 gap-4 w-78 h-80 text-m-10"
            onClick={() => item.type && setOpenType(item.type as 'uniform' | 'room')}
          >
            <img src={item.iconOn} alt={item.label} />
            {item.label}
          </Button>

          {ButtonItems[ButtonItems.length - 1].label !== item.label && (
            <div className="w-1 h-12 bg-input"></div>
          )}
        </>))}
      </div>

      {/* 단체복 사이즈 확인 팝업 */}
      <Popup
        open={openType === 'uniform'}
        onOpenChange={() => setOpenType(null)}
        title="단체복 사이즈 정보"
        variant="half"
        confirmText="변경"
        height="auto"
        onConfirm = {() => setOpenType(null)}
      >
        <div className="px-24 space-y-12">
          <div className="text-m-7">2025썸페 단체복</div>
          <ComboBox
            value={value}
            onChange={setValue}
            options={[
              { label: '사이즈 S', value: '사이즈 S' },
              { label: '사이즈 M', value: '사이즈 M' },
              { label: '사이즈 L', value: '사이즈 L' },
            ]}
          />
          <div className="flex items-center gap-12 text-m-11 text-gray-2 bg-disabled rounded-[8px] px-16 py-6 mt-4">
            접수 마감일
            <div className="text-body-3 text-gray-4">01/20(월)</div>
            <Badge variant='destructive'>마감</Badge>
          </div>
        </div>
      </Popup>

      {/* 객실 정보 확인 팝업 */}
      <Popup
        open={openType === 'room'}
        onOpenChange={() => setOpenType(null)}
        title="객실 정보"
        variant="half"
        confirmText="확인"
        height="auto"
        onConfirm = {() => setOpenType(null)}
      >
        <div className="px-24">
          <Badge variant='primary'>{ROOM_INFORMATION.type}</Badge>
          <div className="text-m-4 mt-8">{ROOM_INFORMATION.hotel}</div>
          <div className="mt-12">
            <div className="flex items-center gap-8 text-m-7 text-gray-3">
              <img src="/images/common/icon_room_2.svg" />
              객실 번호
              <div className="text-gray-2 ml-8">{ROOM_INFORMATION.num}</div>
            </div>
            <div className="flex items-center gap-8 text-m-7 text-gray-3 mt-4">
              <img src="/images/common/icon_roommate.svg" />
              룸메이트
              <div className="text-gray-2 ml-8">{ROOM_INFORMATION.mate ? ROOM_INFORMATION.mate : '없음'}</div>
            </div>
          </div>
        </div>
      </Popup>
    </>
  )
}
ScheduleActionButton.displayName = 'ScheduleActionButton'