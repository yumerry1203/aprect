import type { DisplaySchedule } from '@/features/events/hook/mapSchedule'
import { cn } from '@/shared/lib/utils'
import { ScheduleTag } from '@/shared/ui/ScheduleTag'
import { Button } from '@/shared/ui/button'
import { Badge } from '@/shared/ui/badge'
import { Popup } from "@/shared/ui/popup"
import { useState } from "react"
import { useNavigate } from '@tanstack/react-router'

interface Props {
  item: DisplaySchedule
  eventId: string
  scheduleId: string
  isPast?: boolean
  type?: 'line' | 'default'
}

export const ScheduleCard = ({
  item,
  eventId,
  scheduleId,
  isPast,
  type = 'default',
}: Props) => {
  const isCancelled = item.isCancel === true
  const navigate = useNavigate()
  const line = type === 'line'
  const [openAdminPop, setOpenAdminPop] = useState(false)
  const [openEventPop, setOpenEventPop] = useState(false)

  return (
    <div className="flex gap-16">

      {/* 번호 */}
      { !line && 
        <div className="flex flex-col gap-12">
          <div
            className={cn(
              "w-32 h-32 min-w-32 min-h-32 rounded-full bg-point-navy text-m-6 flex items-center justify-center text-white",
              isPast && "bg-input",
              isCancelled && "bg-disabled",
            )}
          >
            {isCancelled ? (
              <img src="/images/icons/icon_cancel.svg" />
            ) : (
              item.displayIndex
            )}
          </div>
          <div className="w-2 h-full mx-16 bg-[#eee]"></div>        
        </div>
      }

      {/* 내용 */}
      <div
        className={cn(
          "flex-1",
          line && 'border border-input rounded-[16px] p-20'
        )}
      >
        {/* 시간 & 옵션 */}
        {!line && 
          <div className="flex items-center justify-between">
            <div className={cn(
              "text-m-8",
              (isPast || isCancelled) && "text-gray-4",
              isCancelled && "line-through"
            )}>
              {item.startTime}~{item.endTime}
            </div>
            <div 
              className="flex"
              onClick={() => {              
                navigate({ 
                  to: '/events/$id/schedule/$scheduleId/option', 
                  params: { id: eventId, scheduleId: scheduleId },                
                });
              }}
            >
              <div className={cn(
                "text-m-10 text-gray-2",
                (isPast || isCancelled) && "text-gray-4",
              )}>
                옵션일정
              </div>
              <div className="text-m-9 text-primary underline underline-offset-2 ml-4">{item.optionNum}</div>
            </div>
          </div>
        }
        {/* 일정 유형 */}
        <ScheduleTag type={item.type} className="mt-12"/>

        {/* 일정명 */}
        <div className={cn(
          "text-m-6 mt-12",
          (isPast || isCancelled) && "text-gray-4",
          isCancelled && "line-through"
        )}>
          {isCancelled && (
            <Badge variant="disabled" className="mr-12">취소</Badge>
          )}
          {item.title}
        </div>

        {/* 위치 & 인원 */}
        <div className="text-m-7 text-gray-2 mt-12">
          {line && 
            <div className="flex items-center gap-8">
              <img src="/images/icons/icon_time.svg" alt="시간" />
              <div className={cn(
                "text-m-8 text-gray-2",
                (isPast || isCancelled) && "text-gray-4",
                isCancelled && "line-through"
              )}>{item.startTime} - {item.endTime}</div>
            </div>
          }
          <div className="flex items-center gap-8">
            <img src="/images/icons/icon_location.svg" alt="위치" />
            <div className={cn(
              "text-m-8 text-gray-2",
              (isPast || isCancelled) && "text-gray-4",
              isCancelled && "line-through"
            )}>{item.location}</div>
          </div>
          { !isCancelled && (
            <div className="flex items-center gap-8">       
              <img src="/images/icons/icon_human.svg" alt="인원" />
              <div className={cn("flex items-center text-m-8 text-gray-2", isPast && "text-gray-4")}>
                {item.peopleNum}명 
                <div className={cn("text-m-10 text-gray-3 ml-4", isPast && "text-gray-4")}>(체크인 {item.checkInNum}명)</div>  
              </div>
            </div>
          )}
        </div>

        {/* 버튼 */}
        { !item.isCancel && <>
          <div className="flex gap-8 mt-24">
            { item.adminNoti.length > 0 && 
              <Button 
                variant="muted"
                className="flex-1"
                onClick={() => setOpenAdminPop(true) }
              >
                운영자 공지
              </Button>
            }
            { item.eventNoti.length > 0 && 
              <Button 
                variant="muted"
                className="flex-1"
                onClick={() => setOpenEventPop(true) }
              >
                행사 공지
              </Button>
            }
          </div>
          <Button 
            variant="muted"
            className="flex gap-4 w-full mt-8"
            onClick={() => {              
              navigate({ 
                to: '/events/$id/schedule/$scheduleId/detail/$detailId', 
                params: { id: eventId, scheduleId: scheduleId, detailId: item.id },                
              });
            }}
          >
            <img src="/images/icons/icon_today_gray.svg" />
            상세 보기
          </Button>          
          </>
        }

      </div>
      
      {/* 운영자 공지 팝업 */}
      <Popup
        open={openAdminPop}
        onOpenChange={setOpenAdminPop}
        title="운영자 공지"
        variant="half"
        confirmText="확인"
        height="auto"
        onConfirm={() => setOpenAdminPop(false)}
      >
        <div className="px-24 space-y-20">
          <img src="/images/common/icon_admin.svg" className="w-40 h-40 mx-auto" />
          <div className="text-m-8">{item.adminNoti}</div>
          <div className="flex items-center gap-4 text-m-11 text-gray-2 bg-disabled p-12 rounded-lg">
            <img src="/images/common/icon_tooltip_gray.svg" className="w-24 h-24" />
            행사 운영자만 조회하는 공지입니다.  
          </div>
        </div>
      </Popup>

      {/* 행사 공지 팝업 */}
      <Popup
        open={openEventPop}
        onOpenChange={setOpenEventPop}
        title="행사 공지"
        variant="half"
        confirmText="확인"
        height="auto"
        onConfirm={() => setOpenEventPop(false)}
      >
        <div className="px-24 space-y-20">
          <img src="/images/common/icon_admin2.svg" className="w-40 h-40 mx-auto" />
          <div className="text-m-8">{item.eventNoti}</div>
        </div>
      </Popup>
    </div>
  )
}