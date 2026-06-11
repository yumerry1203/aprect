
import type { ScheduleTagType } from '@/shared/ui/ScheduleTag'
export interface RoomInfo {
  type: string
  num: string
  mate: string[]
}

export type EventStatus = '준비중' | '진행중' | '종료' | '취소'

export interface Event {
  id: string
  name: string
  schedule: string
  location: string
  status: EventStatus
  participationStatus: 'accepted' | 'declined' | 'pending'
  isScheduleShared: boolean
}

export interface Option {
  title:string
  option:string
  date:string
}

export interface DayItem {
  date: string
  day: string
  full: Date
}

export interface ScheduleItem {
  id: string
  title: string
  startTime: string   
  endTime: string     
  location: string
  optionNum: number
  type:ScheduleTagType
  peopleNum: number
  checkInNum: number
  adminNoti:string
  eventNoti:string
  mapNoti:string
  isCancel: boolean
}

export interface Transportation {
  transportation:string
  number:string
  departure: string
  destination: string
  depTime:string,
  arrTime:string,
}

export type OptionScheduleItem = {
  id: string
  originalId: string
  title: string
  location: string
  time: string
  maxParticipants: string
  isUnlimited: boolean
  autoAssign: boolean
}