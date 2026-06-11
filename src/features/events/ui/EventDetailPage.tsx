import { AttendanceResponseCard } from '@/features/events/ui/AttendanceResponseCard'
import { OptionCard } from '@/features/events/ui/OptionCard'
import { ROOM_INFORMATION, MOCK_OPTIONS, UNIFORM_SIZE } from '@/features/events/model/eventDetail.mock'
import { useEventDetail } from '@/features/events/hook/useEventDetailPage'
import { useFloatingAnchor } from '@/shared/hooks/useFloatingAnchor'
import { FloatingAnchorButton } from '@/shared/ui/FloatingAnchorButton'

/**
 * 행사 상세 페이지 컴포넌트
 */
export const EventDetailPage = ({ id }: { id: string }) => { 

  const roominfo = ROOM_INFORMATION
  const option = MOCK_OPTIONS
  const size = UNIFORM_SIZE
  const { event, status, setStatus, handleChangeStatus, navigateToScheduleDetail } = useEventDetail(id)
  const {
    anchorRef: noticeRef,
    containerRef: contentRef,
    visible: showFloatButton,
    scrollToAnchor,
  } = useFloatingAnchor()

  if (!event) {
    return (
      <div className="p-20">
        존재하지 않는 행사입니다.
      </div>
    )
  }
  
  return (
    <>
    <div>    
      <div ref={contentRef} className="p-24">

        {/* 행사 기본 정보 */}
        <div className="text-title-3">{event.name}</div>
        <div className="mt-16 space-y-4">
          <div className="flex items-center gap-8">
            <img src="/images/icons/icon_time.svg" alt="일정" />
            <div className="text-m-7 text-gray-3 w-48">시간</div>
            <div className="text-m-8 text-gray-2">{event.schedule}</div>
          </div>
          <div className="flex items-center gap-8">
            <img src="/images/icons/icon_location.svg" alt="위치" />
            <div className="text-m-7 text-gray-3 w-48">장소</div>
            <div className="text-m-8 text-gray-2">{event.location}</div>
          </div>
        </div>
        
        {/* 행사 일정 바로가기 - 참여 확정 + 일정 공유 후에만 표시 */}
        {status === 'accepted' && event.isScheduleShared && (
          <div
            className="flex items-center justify-between px-20 py-22 mt-24 border border-line rounded-[12px] shadow-[0_2px_8px_0_rgba(0,0,0,0.12)]"
            onClick={() => navigateToScheduleDetail(id)}
          >
            <div className="flex items-center">
              <img src="/images/common/icon_schedule_total.svg" alt="행사 일정" className="w-48 h-48 mr-8" />
              <div>
                <div className="text-m-6">행사 일정 보기</div>
                <div className="text-m-11 text-gray-2">참석하는 행사일정을 확인하세요</div>
              </div>
            </div>
            <img src="/images/icons/icon_back.svg" alt="화살표" className="w-16 h-16 rotate-180" />
          </div>
        )}

        {/* 행사 참여 응답 */}
        <AttendanceResponseCard
          name="홍길동"
          status={status}
          onAccept={() => setStatus('accepted')} 
          onDecline={() => setStatus('declined')}
          onChange={handleChangeStatus}
        />          
      </div>

      {/* 행사 옵션 + 객실/교통 - 참여 확정 + 일정 공유 후에만 표시 */}
      {status === 'accepted' && event.isScheduleShared && (
        <>
          {/* 행사 옵션 */}
          <div ref={noticeRef} className="bg-disabled py-48 px-24">
            <div className="text-title-4">
              행사 참여와 관련된 정보를<br/>
              확인할 수 있어요
            </div>
            <div className="text-m-10 text-gray-3 mt-24 mb-12">단체복 사이즈</div>
            <div className="space-y-8">
              {size.map((size) => (
                <OptionCard key={`${size.title}-${size.date}`} item={size} />
              ))}
            </div>
            <div className="text-m-10 text-gray-3 mt-24 mb-12">옵션일정</div>
            <div className="space-y-8">
              {option.map((opt) => (
                <OptionCard key={`${opt.title}-${opt.date}`} item={opt} />
              ))}
            </div>
          </div>

          {/* 객실 및 교통수단 */}
          <div className="bg-white px-24 pt-48 pb-[124px]">
            <div className="text-m-4">객실 정보</div>
            <div className="space-y-4 mt-12">
              <div className="flex text-m-7">
                <div className="w-80 mr-16 text-m-8 text-gray-3">객실 타입</div>{roominfo.type}
              </div>
              <div className="flex text-m-7">
                <div className="w-80 mr-16 text-m-8 text-gray-3">객실번호</div>{roominfo.num}
              </div>
              <div className="flex text-m-7">
                <div className="w-80 mr-16 text-m-8 text-gray-3">룸메이트</div>
                <div>
                  {roominfo.mate.map((mate, idx) => (
                    <span key={mate}>
                      {mate}
                      {idx < roominfo.mate.length - 1 && ', '}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="w-full h-1 bg-input my-40"></div>
            <div>
              <div className="flex justify-between text-m-4">
                교통 수단 정보
                <img src="/images/icons/icon_back.svg" alt="화살표" className="w-16 h-16 rotate-180"/>
              </div>
              <div className="text-m-8 text-gray-3 mt-4">교통 수단 정보 보러가기</div>
            </div>
          </div>
        </>
      )}
    </div>
    {/* FloatingAnchorButton - 참여 확정 + 일정 공유 후에만 표시 */}
    {status === 'accepted' && event.isScheduleShared && (
      <FloatingAnchorButton
        show={showFloatButton}
        onClick={scrollToAnchor}
        label="행사 관련 내용을 확인해보세요"
      />
    )}
    </>
  )
}