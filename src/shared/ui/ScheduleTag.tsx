import { cn } from "@/shared/lib/utils"

export interface ScheduleTagProps {
  type:ScheduleTagType
  className?: string
}

export type ScheduleTagType =
  | 'move'
  | 'meal'
  | 'party'
  | 'tour'
  | 'education'
  | 'etc'

  export const SCHEDULE_TAG_TEXT: Record<ScheduleTagType, string> = {
    move: '🚌 이동',
    meal: '🍚 식사',
    party: '🍷 연회',
    tour: '✈️ 투어',
    education: '📖 교육',
    etc: '📍 기타',
  }


export const ScheduleTag = ({type, className}:ScheduleTagProps) => {
  return (
    <div
      className={cn(
        'inline-block items-center rounded-full px-10 py-4 border border-input bg-white text-gray-2 text-body-6',
        className
      )}
    >
      {SCHEDULE_TAG_TEXT[type]}
    </div>
  )
}

ScheduleTag.displayName = "ScheduleTag"


