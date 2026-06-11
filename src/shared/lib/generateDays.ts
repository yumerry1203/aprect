import { format, addDays } from 'date-fns'
import { ko } from 'date-fns/locale'

export interface DayItem {
  date: string     // "일"
  day: string      // "요일"
  full: Date       // 실제 날짜
}

export const generateDays = (
  anchor: Date,
  before = 7,
  after = 14
): DayItem[] => {
  const result: DayItem[] = []

  for (let i = -before; i <= after; i++) {
    const current = addDays(anchor, i)

    result.push({
      date: format(current, 'd', { locale: ko }),
      day: format(current, 'EEE', { locale: ko }),
      full: current,
    })
  }

  return result
}