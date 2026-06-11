import { useCallback } from "react"
import { useAlertStore } from "@/shared/ui/alert.store"
import { Popup } from "@/shared/ui/popup"
import { useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { ResultPopup } from '@/features/invitation/ui/ResultPopup'
import { SelectUniformPopup } from '@/features/invitation/ui/SelectUniformPopup'
import { type ResultVariant } from '../model/resultVariants'

export interface InvitationPopupProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: () => void | Promise<void>
  isSubmitting?: boolean
}

/**
 * 초대장 팝업
 */

export const InvitationPopup = ({
  open,
  onOpenChange,
}: InvitationPopupProps) => {
  const navigate = useNavigate()
  const data = {
    title: '2025 제주 썸머 페스티벌',
    startDate: '2025년 1월 1일 (월요일)',
    endDate: '2025년 2월 1일 (월요일)',
    place: '제주 자갈치시장',
    name: '홍길동'
  }

  const { showConfirm } = useAlertStore()
  const [resultOpen, setResultOpen] = useState(false)
  const [uniformOpen, setUniformOpen] = useState(false)
  const [variant, setVariant] = useState<ResultVariant>('absence')

  // 접수 마감일 이후 팝업 
  const handleOpenAlert = useCallback(async () => {
    await showConfirm({
      title: "마감일이 지나 접수가 불가합니다.",
      description: "행사 담당자에게 별도로 문의해 주세요.",
      confirmText: "확인",
    })
    setVariant('absence')
    setResultOpen(true)
  }, [showConfirm, navigate])

  //초대장 닫을 경우 팝업
  const handleBeforeClose = useCallback(async () => {
    const result = await showConfirm({
      title: "나중에 답변주셔도 돼요.",
      description: (
        <>
          초대 마감일(26년 1월 1일) 전까지<br/>
          행사 → 준비중 행사에서<br/>
          참가 여부를 다시 선택할 수 있어요.
        </>
      ),
      confirmText: "나중에 할게요",
      cancelText: "지금 할게요",
    })

    // 나중에 할게요
    if (result) {
      navigate({ to: '/events' })
      return false
    }
    return false
  }, [showConfirm])

  const handleOpenParticipation = () => {
    setUniformOpen(true)
  }
  return (<>
    <Popup
      open={open}
      onOpenChange={onOpenChange}
      title="초대장 도착"
      cancelText="불참할게요"
      confirmText="참가할게요"
      onConfirm={handleOpenParticipation}
      onCancel={handleOpenAlert}
      onBeforeClose={handleBeforeClose}
      closeOnConfirm={false}
      height="auto"
      variant="default"
      bgGradient={true}
    >
      <div className="flex flex-col items-center px-24 pt-40 pb-60">
        <img src="/images/common/icon_invitation.svg" alt="초대장" className="w-94 h-94" />
        <div className="text-m-1 text-center mt-16">
          홍길동님을 위한<br />
          <div className="inline text-primary">초대장이 도착</div>했습니다.
        </div>
        <div className="p-24 bg-disabled w-full mt-32 rounded-[1.2rem]">
          <div className="text-m-4">{data.title}</div>
          <div className="w-full h-1 bg-input mt-12 mb-20"></div>
          <div className="flex flex-col gap-12 text-m-7">
            <div className="flex justify-between items-start">
              <div className="flex gap-8 items-center min-w-80">
                <img src="/images/icons/icon_round_clock.svg" alt="시간" className="w-24 h-24" />
                <div className="text-gray-3">시간</div>
              </div>
              <div className="flex justify-end flex-wrap">
                <div className="text-right">{data.startDate}</div>
                <div className="text-right">&nbsp;~&nbsp;{data.endDate}</div>
              </div>     
            </div>
            <div className="flex justify-between items-start">
              <div className="flex gap-8 items-center">
                <img src="/images/icons/icon_round_place.svg" alt="장소" className="w-24 h-24" />
                <div className="text-gray-3">장소</div>
              </div>
              <div>{data.place}</div>
            </div>
            <div className="flex justify-between items-start">
              <div className="flex gap-8 items-center">
                <img src="/images/icons/icon_round_user.svg" alt="사용자" className="w-24 h-24" />
                <div className="text-gray-3">행사 참여 이름</div>
              </div>
              <div>{data.name}</div>
            </div>            
          </div>
        </div>
        <div 
          className="text-body-4 text-gray-3 underline underline-offset-2 mt-24"
          onClick={() => navigate({ to: '/events' })}  
          >
          26년 1월 1일까지 생각해보고 답할게요
        </div>
      </div>
    </Popup>

    <ResultPopup
      open={resultOpen}
      onOpenChange={setResultOpen}
      variant={variant}
      onConfirm={async () => {
      }}
    />
    <SelectUniformPopup
      open={uniformOpen}
      onOpenChange={setUniformOpen}
    />

    </>
  ) 
}
InvitationPopup.displayName = 'InvitationPopup' 