import type { TodayStatus } from '@/features/today/model/types'
import { EmptyPage } from '@/features/today/ui/EmptyPage'
import { TodaySchedule } from '@/features/today/ui/TodaySchedule'
import { TodayEventList } from '@/features/today/ui/TodayEventList'
import { UpcomingEventList } from '@/features/today/ui/UpcomingEventList'
import { DateSlider } from "@/shared/ui/DateSlider"
import { formatDate } from "@/shared/lib/format"
import { Weather } from "@/shared/ui/Weather"
import { Header } from '@/shared'
import { Popup } from '@/shared/ui/popup'
import { useState } from 'react'
import { ScheduleTag } from '@/shared/ui/ScheduleTag'
import { MOCK_SCHEDULE } from '@/features/events/model/eventDetail.mock'
import { Schedule } from './Schedule'

/**
 * 인증 후 첫 페이지 (TODAY) 컴포넌트
 * 오늘 예정된 행사/일정 요약
 */
export const HomePage = () => {
  const status: TodayStatus = "ONGOING_SINGLE" // 퍼블 확인용 'EMPTY' , 'ONGOING_SINGLE', 'ONGOING_MULTI' , 'UPCOMING' 

  const now = new Date()
  const [open, setOpen] = useState(false)
  const [transportOpen, setTransportOpen] = useState(false)
  const [sliderDate, setSliderDate] = useState(() => new Date('2026-12-03'))
  const sliderAnchor = new Date('2026-12-01')
  const schedule = MOCK_SCHEDULE[1]

  const renderContent = () => {
    switch (status as TodayStatus) {
      case 'EMPTY':
        return <EmptyPage />

      case 'ONGOING_SINGLE':
        return <TodaySchedule/>

      case 'ONGOING_MULTI':
        return <TodayEventList/>

      case 'UPCOMING':
        return <UpcomingEventList/>

      default:
        return null
    }
  }

  return ( <>
    <div 
      className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[312px] -z-10"
      style={{
      background:
        'linear-gradient(180deg, rgba(25, 210, 151, 0.04) 0%, rgba(13, 194, 244, 0.04) 48.31%, rgba(255, 255, 255, 0.04) 96.61%)',
    }}
    ></div>
    <div className="h-full">
      <Header/>
      <div className="flex flex-col gap-12 text-m-5 pt-24 pl-24 pr-0">
        {status === 'ONGOING_SINGLE' ? (
          <DateSlider
            anchorDate={sliderAnchor}
            selectedDate={sliderDate}
            onChange={setSliderDate}
          />
        ) : (
          formatDate.format(now, 'yyyy년 M월 d일')
        )}
      </div>
      <div className="p-24 mt-8 pb-[124px]">
        <Weather/>
        <div>
          {renderContent()}
        </div>
      </div>
    </div>
    
    {/* 일정 체크인 팝업 */}
    <Popup
      open={open}
      onOpenChange={setOpen}
      title=" "
      variant="half"
      confirmText="체크인하기"
      height="auto"
      onConfirm={() => setOpen(false)}
    >
        <div className="px-24">
          <div className="flex flex-col items-center gap-4">
            <img src="/images/icons/icon_round_check.svg" />
            <div className="text-m-2 mt-12">시작 전 <div className="inline text-primary">체크인을 완료</div>해 주세요</div>
            <div className="text-m-8 text-gray-2">곧 일정이 시작됩니다.</div>
          </div>
          
          <div className="bg-disabled rounded-[8px] p-24 mt-24">
            {/* 교통수단이 있을 경우 (일정 타입이 이동일 때) */}
            {schedule.type === 'move' && (
              <div className="flex items-center gap-8 text-m-7 text-gray-2">
                <ScheduleTag type={schedule.type} />
                <div>{schedule.title}</div>
              </div>
            )}

            <div className="text-m-2 mt-8">{schedule.title}</div>
            <div className="mt-16">
              <div className="flex items-center gap-8 text-m-7 text-gray-3">
                <img src="/images/icons/icon_time.svg" />
                일정 시간
                <div className="text-gray-2 ml-8">{schedule.startTime} ~ {schedule.endTime}</div>
              </div>
              <div className="flex items-center gap-8 text-m-7 text-gray-3 mt-4">
                <img src="/images/icons/icon_location.svg" />
                일정 장소
                <div className="text-gray-2 ml-8">{schedule.location}</div>
              </div>
            </div>
          </div>
        </div>
      </Popup>

      {/* 교통 배차 정보 */}
      <Popup
        open={transportOpen}
        onOpenChange={setTransportOpen}
        title="교통 배차 정보"
        hideCancel
        height="auto"
      >
        <div>
          <div className="flex flex-col gap-12 text-m-5 pt-24 pl-24 pr-0">
            <DateSlider
              anchorDate={sliderAnchor}
              selectedDate={sliderDate}
              onChange={setSliderDate}
            />
          </div>
          <div className="h-[9px] bg-[#F4F4F4] mt-32"></div>
          <div className='p-24'>
            <Schedule eventId="event-1" scheduleId="schedule-1" type="transport" />
          </div>
        </div>
      </Popup>
    </>)
}

HomePage.displayName = "HomePage"
