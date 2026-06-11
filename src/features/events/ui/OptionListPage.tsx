
import { Switch } from '@/shared/ui/switch'
import { useState } from "react"
import { MOCK_OPTIONSET } from '@/features/events/model/eventDetail.mock'
import { ScheduleCard } from '@/features/events/ui/ScheduleCard'
import { mapScheduleForDisplay } from '@/features/events/hook/mapSchedule'


export const OptionListPage = ({eventId, scheduleId}: {eventId:string, scheduleId:string}) => {
  const [showCancelled, setShowCancelled] = useState(false)  
  const item = MOCK_OPTIONSET
  const displaySchedule = mapScheduleForDisplay(item)

  const visibleSchedules = displaySchedule.filter((item) => {
    if (showCancelled) return true        
    return item.isCancel !== true      
  })
  return (
    <div className="p-24 pb-[124px]">
      <div className="text-title-3">26년 12월 2일 옵션일정 세트명옵션일정 세트명</div>
      <div className="flex justify-between items-center py-12 px-20 text-gray-2 text-body-4 rounded-lg bg-disabled mt-40">
        취소일정 함께 보기
        <Switch
          checked={showCancelled}
          onChange={(e) => setShowCancelled(e.target.checked)}
        />
      </div>
      <div className="mt-20 space-y-16">
        {visibleSchedules.map((item) => (
          <ScheduleCard
            key={item.id}
            eventId={eventId}
            scheduleId={scheduleId}
            item={item}   
            type="line"
          />
        ))}
      </div>
    </div>
  )
}