export type TodayStatus =
  | 'EMPTY'          //  오늘 일정 , 예정된 일정 없음
  | 'ONGOING_SINGLE' //  진행중 1개
  | 'ONGOING_MULTI'  //  진행중 여러개
  | 'UPCOMING'  //  예정된 일정만 있음