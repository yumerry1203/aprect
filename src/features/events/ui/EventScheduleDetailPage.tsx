import { FloatingMenu } from './FloatingMenu'
import { DateSlider } from '@/shared/ui/DateSlider'
import { formatDate } from '@/shared/lib/format'
import { Switch } from '@/shared/ui/switch'
import { Button } from '@/shared/ui/button'
import { useState } from "react"
import { ScheduleCard } from '@/features/events/ui/ScheduleCard'
import { MOCK_SCHEDULE } from '@/features/events/model/eventDetail.mock'
import { mapScheduleForDisplay } from '@/features/events/hook/mapSchedule'
import { useRef, useLayoutEffect } from "react"

/**
 * 상세 일정 보기 페이지 컴포넌트
 * routes/_authenticated/events/$id/schedule/$scheduleId.tsx 에서 import하여 사용
 */
export const EventScheduleDetailPage = ({eventId, scheduleId}: {eventId:string, scheduleId:string}) => {
  
  const fakeNow = new Date('2025-12-03T10:00:00') 
  const anchorDate = new Date(fakeNow)
  anchorDate.setHours(0, 0, 0, 0)
  const schedule = MOCK_SCHEDULE
  const displaySchedule = mapScheduleForDisplay(schedule)
  
  const [selectedDate, setSelectedDate] = useState(
    new Date(fakeNow)
  )
  const [showPast, setShowPast] = useState(false)        // 지난 일정 보기 여부
  const [expandUpcoming, setExpandUpcoming] = useState(false) // 남은 일정 펼침 여부
  const [showCancelled, setShowCancelled] = useState(false)   // 취소 일정 포함 여부
  const baseDate = formatDate.format(selectedDate, 'yyyy-MM-dd')

  const parsedSchedule = displaySchedule
    .map((item) => ({
      ...item,
      startDate: new Date(`${baseDate}T${item.startTime}:00`)
    }))
  .sort((a, b) => a.startDate.getTime() - b.startDate.getTime())

  /* 필터 + 남은일정 제한을 한 번에 처리 */
  let upcomingCount = 0

  const visibleSchedules = parsedSchedule.filter((item) => {
    const isPast = item.startDate < fakeNow

    if (!showPast && isPast) return false // 지난 일정 숨김
    if (!showCancelled && item.isCancel) return false// 취소 일정 숨김
    if (!isPast) {  // 남은 일정 1개만 노출
      upcomingCount++
      if (!expandUpcoming && upcomingCount > 1) return false
    }

    return true
  })

  /* 남은일정보기 클릭시 스크롤 고정 */
  const scrollLockRef = useRef(false)
  const prevScrollYRef = useRef(0)

  useLayoutEffect(() => {
    if (scrollLockRef.current) {
      window.scrollTo({
        top: prevScrollYRef.current,
        behavior: "auto"
      })
      scrollLockRef.current = false
    }
  }, [expandUpcoming])

  return (
    <>
      <div className="px-24 pt-24 pb-[124px]">
        <div className="relative pb-32">
          <div className="text-m-5 mb-16">{formatDate.yearMonth(selectedDate)}</div>
          <DateSlider
            selectedDate={selectedDate}
            onChange={setSelectedDate}
            anchorDate={anchorDate}
          />
          <div className="absolute -bottom-9 left-1/2 -translate-x-1/2 w-[100vw] max-w-[600px] h-9 bg-[#F4F4F4]"></div>
        </div>
        <div className="pt-42">
          <div className="flex justify-between items-center py-12 px-20 text-body-4 rounded-lg bg-disabled">
            취소일정 함께 보기
            <Switch
              checked={showCancelled}
              onChange={(e) => setShowCancelled(e.target.checked)}
            />
          </div>
          {parsedSchedule.some(item => item.startDate < fakeNow) && (
            <Button
              variant="ghost"
              className="h-auto px-0 mt-32 text-body-4 text-gray-3 underline underline-offset-2"
              onClick={() => setShowPast(prev => !prev)}
            >
              {showPast ? '지난 일정 숨기기' : '지난 일정 보기'}
            </Button>
          )}
          <div className="space-y-32 mt-24">
            {visibleSchedules.map((item) => {
              const isPast = item.startDate < fakeNow

              return (
                <ScheduleCard
                  key={item.id}
                  item={item}
                  eventId={eventId}
                  scheduleId={scheduleId}
                  isPast={isPast}  
                />
              )
            })}
          </div>
          {parsedSchedule.filter(s => s.startDate >= fakeNow && (!s.isCancel || showCancelled)).length > 1 && (
            <Button
              variant="common"
              size="lg"
              className="w-full mt-32"
              onClick={() => {
                prevScrollYRef.current = window.scrollY   
                scrollLockRef.current = true              
                setExpandUpcoming(prev => !prev)
              }}
            >
              {expandUpcoming ? '남은 일정 접기' : '남은 일정 보기'}
              <img
                src="/images/icons/icon_back.svg"
                alt="화살표"
                className={`w-16 h-16 transition-transform duration-200 ml-8 ${
                  expandUpcoming ? 'rotate-90' : '-rotate-90'
                }`}
              />
            </Button>
          )}
        </div>
      </div>

      <FloatingMenu />
    </>
  )
}