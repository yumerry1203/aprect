import { cn } from '@/shared/lib/utils'
import { Button } from '@/shared/ui/button'

export type AttendanceStatus = 'pending' | 'accepted' | 'declined'

interface AttendanceResponseCardProps {
  name: string
  status: AttendanceStatus
  onAccept?: () => void
  onDecline?: () => void
  onChange?: () => void
}

export const AttendanceResponseCard = ({
  name,
  status,
  onAccept,
  onDecline,
  onChange,
}: AttendanceResponseCardProps) => {
  const isPending = status === 'pending'
  const isAccepted = status === 'accepted'
  const isDeclined = status === 'declined'
  const getAttendanceImage = (status: AttendanceStatus) => {
    switch (status) {
      case 'accepted':
        return 'icon_email2'
  
      case 'declined':
        return 'icon_email3'
  
      case 'pending':
      default:
        return 'icon_invite'
    }
  }
  return (
    <div
      className={cn(
        'rounded-[16px] p-24 mt-32 w-full bg-primary-10',
        isDeclined && 'bg-disabled'
      )}
    >
      {/* 텍스트 영역 */}
      <div className="text-title-4">
        {name}님,<br />

        {isPending && (<>
          <div className="inline text-primary">참석 여부</div>를 선택해주세요
        </>)}
        
        {isAccepted && (<>
          <div className="inline text-primary">행사 참석</div>이 등록되었어요
        </>)}
        
        {isDeclined && (<>
          <div className="inline text-gray-4">행사 불참</div>으로 등록되었어요
        </>)}       

      </div>
      <div className="text-m-10 text-gray-3 mt-8">2/6(금)까지 참가 상태 변경이 가능해요</div>
      <img src={`/images/common/${getAttendanceImage(status)}.svg`} alt="초대" className="w-104 h-104 mx-auto mt-8" />


      {/* 버튼 영역 */}
      {isPending && (
        <div className="flex gap-8">
          <Button
            onClick={onDecline}
            variant="common"
            size="lg"
            className="w-full mt-20 h-48 text-m-9"
          >
            불참합니다
          </Button>

          <Button
            onClick={onAccept}
            variant="secondary"
            size="lg"
            className="w-full mt-20 h-48 text-m-9"
          >
            참가할게요
          </Button>

          
        </div>
      )}

      {(isAccepted || isDeclined) && (
        <Button
          onClick={onChange}
          variant="secondary"
          size="lg"
          className="w-full mt-20 h-48 text-m-9"
        >
          {isAccepted ? '불참(으)로 변경할게요' : '참가(으)로 변경할게요'}
        </Button>
      )}
    </div>
  )
}