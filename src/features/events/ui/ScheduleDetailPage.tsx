
import { MOCK_SCHEDULE, TRANSPORTATION_INFO } from '@/features/events/model/eventDetail.mock'
import { ScheduleTag } from '@/shared/ui/ScheduleTag'
import { Button } from '@/shared/ui/button'

interface Props {
  eventId: string
  scheduleId:string
  detailId:string
}
export const ScheduleDetailPage = ({  eventId, scheduleId, detailId }: Props) => {
  
  const detail = MOCK_SCHEDULE.find(
    (schedule) => schedule.id === detailId
  )
  const data = TRANSPORTATION_INFO
  if (!detail) {
    return <div>존재하지 않는 일정입니다.</div>
  }
  return (
    <div className="flex flex-col ">
      <div className="p-24 pb-48">
        {/* 일정 유형 */}
        <ScheduleTag type={detail.type}/>

        {/* 일정명 */}
        <div className="flex gap-12 mt-16">
          <div className="w-32 h-32 min-w-32 min-h-32 rounded-full bg-point-navy text-m-6 flex items-center justify-center text-white">
            1
          </div>
          <div className="text-title-3">{detail.title}</div>
        </div>

        {/* 시간 및 장소 */}
        <div className="text-m-7 text-gray-2 mt-20">
          <div className="flex items-center text-m-7 text-gray-2">
            <img src="/images/icons/icon_time.svg" alt="시간" />
            <div className="w-48 text-gray-3 ml-8">시간</div>
            <div>{detail.startTime} ~ {detail.endTime}</div>
          </div>
          <div className="flex items-center text-m-7 text-gray-2 mt-4">
            <img src="/images/icons/icon_location.svg" alt="위치" />
            <div className="w-48 text-gray-3 ml-8">장소</div>
            <div>{detail.location}</div>
          </div>          
        </div>

        {/* 길 안내 내용 */}
        <div className="p-20 border border-input text-m-8 text-gray-2 rounded-[16px] mt-16">
          {detail.mapNoti}
        </div>

        <Button variant="secondary" size="lg" className="w-full mt-16">지도 보기</Button>
      </div>

      <div className="flex-1 px-24 pt-48 pb-[124px] bg-disabled space-y-48">
        {/* 교통수단 */}
        <div>
          <div className="text-m-6">교통수단</div>
          <div className="pt-16 px-24 pb-20 mt-12 bg-white border border-input rounded-[12px]">
            <div className="flex items-center justify-between">
              <div className="text-m-7">{data.transportation}</div>
              <div className="text-m-11 text-gray-2">{data.number}</div>
            </div>
            <div className="flex gap-8 bg-disabled px-20 py-12 rounded-lg mt-8">
              <div className="flex items-center gap-8 text-m-11 text-gray-2">{data.departure}<div className="text-m-4">{data.depTime}</div></div>
              <img src="/images/common/icon_airplane.svg" />
              <div className="flex items-center gap-8 text-m-11 text-gray-2">{data.destination}<div className="text-m-4">{data.arrTime}</div></div>
            </div>
          </div>
        </div>

        {/* 운영자 공지 */}
        <div>
          <div className="flex items-center gap-12 text-m-6">
            <img src="/images/common/icon_admin.svg" className="w-40 h-40" />
            운영자 공지
          </div>
          <div className="bg-white border border-input rounded-[16px] rounded-tl-none p-20 mt-12 text-m-8">
            {detail.adminNoti}
          </div>
        </div>
        <div>
          <div className="flex items-center gap-12 text-m-6">
            <img src="/images/common/icon_admin2.svg" className="w-40 h-40" />
            행사 공지
          </div>
          <div className="bg-white border border-input rounded-[16px] rounded-tl-none p-20 mt-12 text-m-8">
            {detail.eventNoti}
          </div>
        </div>
      </div>
    </div>
  )
}