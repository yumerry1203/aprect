"use client"
import { Popup } from "@/shared/ui/popup"
import { useEffect, useState } from "react"
import { Badge } from '@/shared/ui/badge'
import { Checkbox } from '@/shared/ui/checkbox'
import { ResultPopup } from '@/features/invitation/ui/ResultPopup'
import { FloatingAnchorButton } from '@/shared/ui/FloatingAnchorButton'
import { useFloatingAnchor } from '@/shared/hooks/useFloatingAnchor'
import { ScheduleTag } from '@/shared/ui/ScheduleTag'
import type { ScheduleTagType } from '@/shared/ui/ScheduleTag'

import { SkeletonRect, SkeletonText } from '@/shared/ui/Skeleton'
export interface OptionPopupProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const SKELETON_DURATION_MS = 1000

const OptionCardSkeleton = () => (
  <div className="w-full px-24 py-20 rounded-[1.6rem] space-y-8 bg-muted">
    <SkeletonText width="w-56" tone="onMuted" />
    <SkeletonText width="w-full" tone="onMuted" />
    <SkeletonText width="w-full" tone="onMuted" />
    <SkeletonText width="w-full" tone="onMuted" />
    <SkeletonText width="w-92" tone="onMuted" />
  </div>
)

const SelectOptionPopupSkeleton = () => (
  <div className="px-24 pt-40 pb-60">
    <SkeletonRect width="w-[169px]" height="h-44" />
    <SkeletonRect width="w-full" height="h-44" className="mt-12" />
    <SkeletonRect width="w-full" height="h-44" className="mt-24" />

    <div className="space-y-12 mt-48">
      <OptionCardSkeleton />
      <OptionCardSkeleton />
    </div>
  </div>
)

/**
 * 옵션 일정 선택 팝업
 */

export const SelectOptionPopup = ({
  open,
  onOpenChange,
}: OptionPopupProps ) => {
  const [showSkeleton, setShowSkeleton] = useState(true)
  const [value, setValue] = useState("")
  const [openPopup, setOpenPopup] = useState(false)

  useEffect(() => {
    if (!open) return

    setShowSkeleton(true)
    const timer = setTimeout(() => setShowSkeleton(false), SKELETON_DURATION_MS)
    return () => clearTimeout(timer)
  }, [open])
  
  type Option = {
    id:string
    type : ScheduleTagType
    title: string
    time: string
    departure?: string
    destination: string
    peopleNum?: number
    currentNum?: number
    noLimit: boolean
  }
  const OptionItem: Option[] = [
    {
      id:'opt-1',
      type : 'party',
      title: '디저트 축제 방문',
      time:'08:05 - 10:30',
      departure:'제주 공항',
      destination:'제주 디저트 축제',
      peopleNum:100,
      currentNum:45,
      noLimit:false,
    },
    {
      id:'opt-2',
      type : 'meal',
      title: '꽃 축제 방문',
      time:'08:05 - 10:30',
      destination:'제주도 바다',
      noLimit:true,
    },
    { 
      id:'opt-3',


      type : 'etc',
      title: '바다 낚시',
      time:'08:05 - 10:30',
      destination:'서귀포',
      peopleNum:100,
      currentNum:45,
      noLimit:false,
    },
    {
      id:'opt-4',
      type : 'move',
      title: '야외 골프',
      time:'08:05 - 10:30',
      departure:'제주 공항',
      destination:'골프장',
      peopleNum:100,
      currentNum:100,
      noLimit:false,
    },
    {
      id:'opt-5',
      type : 'tour',
      title: '야외 골프',
      time:'08:05 - 10:30',
      departure:'제주 공항',
      destination:'골프장',
      peopleNum:100,
      currentNum:100,
      noLimit:false,
    },
    {
      id:'opt-6',
      type : 'education',
      title: '야외 골프',
      time:'08:05 - 10:30',
      departure:'제주 공항',
      destination:'골프장',
      peopleNum:100,
      currentNum:100,
      noLimit:false,
    },
  ]

  const notice = "어드민에서 입력한 옵션 일정 주요 안내사항 내용 노출 영역입니다. 최대 200자까지 노출됩니다. 해당 내용이 노출된 경우에만 하단에 동의 버튼이 노출됩니다.} #{어드민에서 입력한 옵션 일정 주요 안내사항 내용 노출 영역입니다. 최대 200자까지 노출됩니다. 해당 내용이 노출된 경우에만 하단에 동의 버튼이 노출됩니다."
  const [check, setCheck] = useState(false)
  const [resultOpen, setResultOpen] = useState(false)
  const {
    anchorRef: noticeRef,
    containerRef: contentRef,
    visible: showFloatButton,
    scrollToAnchor,
  } = useFloatingAnchor()

  return ( <>
    <Popup
      open={open}
      onOpenChange={onOpenChange}
      confirmText='선택 완료'
      onConfirm={() => setResultOpen(true)}
      height="auto"
      variant="default"
      footerVariant="rounded-none"
      showClose={true}
      title="옵션 일정 선택"
    >
      {showSkeleton ? (
        <SelectOptionPopupSkeleton />
      ) : (
        <>
          <div ref={contentRef} className="px-24 pt-40 pb-60">
            <div className="text-m-1">
              <div className="text-primary">1월 1일 (월요일)</div>
              옵션 일정을 선택해 주세요 <div className="text-m-8 inline">(택 1)</div>
            </div>
            <div className="flex itmes-center px-20 py-8 bg-primary-10 rounded-lg mt-24">
              <img src="/images/icons/icon_today.svg" alt="일정" />
              <div className="text-m-8 ml-8">선택 마감일</div>
              <div className="text-m-7 ml-16">1월 20일 (일요일)</div>
            </div>
            <div className="space-y-12 mt-48">
              {OptionItem.map((item) => {
                const isClosed = !item.noLimit && item.peopleNum != null && item.currentNum != null && item.currentNum >= item.peopleNum
                return (
                  <div
                    key={item.id}
                    role="button"
                    tabIndex={isClosed ? -1 : 0}
                    onClick={() => !isClosed && setValue(item.id)}
                    onKeyDown={(e) => !isClosed && e.key === 'Enter' && setValue(item.id)}
                    className={`w-full px-24 py-20 border border-input rounded-[2rem] transition-colors ${
                      isClosed
                        ? 'opacity-60 cursor-not-allowed pointer-events-none'
                        : value === item.id
                          && 'border-2 border-primary-gradient'
                    }`}
                  >
                    <div className="flex justify-between">
                      <div className="px-10 py-4 text-body-6 text-gray-2 border border-input rounded-full min-w-56">{item.type}</div>
                      {isClosed && <Badge variant="disabled">마감</Badge>}
                    </div>
                    <div className="text-m-4 mt-8">{item.title}</div>
                    <div className='flex gap-8 items-center text-m-8 mt-8'>
                      <img src="/images/icons/icon_time.svg" alt="시간" className="w-16 h-16" />
                      <div>{item.time}</div>
                    </div>
                    <div className='flex gap-8 items-center text-m-8'>
                      <img src="/images/icons/icon_location.svg" alt="장소" className="w-16 h-16"/>
                      <div className="flex items-center flex-wrap gap-x-4">
                        {item.departure && (
                          <>
                            {item.departure}
                            <img
                              src="/images/icons/icon_black_arrow.svg"
                              alt="다음 화살표"
                              className="w-16 h-16"
                            />
                          </>
                        )}
                        {item.destination}
                      </div>
                    </div>
                    <div className='flex gap-8 items-center text-m-8'>
                      <img src="/images/icons/icon_human.svg" alt="제한인원" className="w-16 h-16"/>
                      {item.noLimit ? (
                        <div className="text-m-8">인원 제한 없음</div>
                      ) : (
                        <div className="flex">
                          <div className={`${isClosed ? "text-gray-1" : "text-destructive"} text-m-6`}>{item.currentNum}</div>
                          <div className="text-m-7">/{item.peopleNum}명</div>
                        </div>
                      )}
                    </div>
                  </div>
                )})}
            </div>
            <div className="flex gap-4 mt-16">
              <img src="/images/common/icon_tooltip_gray2.svg" alt="알림" className="w-24 h-24" />
              <div className="text-m-11 text-gray-2">
                접수 마감일까지 미응답 시&nbsp;
                <div className="text-destructive inline text-m-9">바다낚시</div>
                (으)로 자동 배정됩니다.
              </div>
            </div>
            <div ref={noticeRef}>
              <div className="text-m-4 mt-48">안내사항을 꼭 확인해 주세요</div>
              <div className="px-24 py-20 bg-disabled text-m-8 text-gray-2 rounded-lg mt-16">
                {notice}
              </div>
            </div>
            <label className="flex items-center gap-12 py-18 mb-16">
              <Checkbox
                checked={check}
                onChange={e => setCheck(e.target.checked)}
              />
              <div className="text-body-5 text-gray-2">[필수] 위 내용을 확인했으며 동의합니다.</div>
            </label>
            <div
              className="text-body-4 text-gray-3 underline underline-offset-2 mt-40 text-center"
              onClick={() => setOpenPopup(true)}
            >
              나중에 선택하면 안되나요?
            </div>
          </div>
          <FloatingAnchorButton
            show={showFloatButton}
            onClick={scrollToAnchor}
            label="아래 안내사항을 확인해 주세요"
            className="bottom-41 w-full"
          />
        </>
      )}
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
        단체복 사이즈를 다시 선택하실 수 있어요. 단, <div className="text-m-6 inline">마감일 </div>이내 미응답하실 경우, 자동으로 
        <div className="text-m-6 inline"> [바다낚시]</div> 일정으로 지정되는 점 꼭 기억해 주세요.
      </p>
    </div>
  </Popup>
  <ResultPopup
    open={resultOpen}
    onOpenChange={setResultOpen}
    variant='participation'
    onConfirm={async () => {
    }}
  />
  </>) 
}
SelectOptionPopup.displayName = 'SelectOptionPopup'
