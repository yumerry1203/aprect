import type { ScheduleItem } from '@/features/events/model/eventDetail.type'

export interface DisplaySchedule extends ScheduleItem {
  displayIndex: number | null 
}

/**
 * 취소를 제외한 일정 
 */

export const mapScheduleForDisplay = (
  items?: ScheduleItem[] 
): DisplaySchedule[] => {
  if (!items || items.length === 0) return [] 

  let index = 1

  return items.map((item) => {
    if (item.isCancel === true) {
      return {
        ...item,
        displayIndex: null,
      }
    }

    return {
      ...item,
      displayIndex: index++,
    }
  })
}