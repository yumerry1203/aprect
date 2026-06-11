import { useMemo } from 'react'
import { MOCK_EVENTS } from '../model/eventDetail.mock'
import type { EventStatus } from '../model/eventDetail.type'

const filterEvents = (status: EventStatus | EventStatus[]) => {
  const statuses = Array.isArray(status) ? status : [status]
  return MOCK_EVENTS.filter((e) => statuses.includes(e.status))
}

export const useEventListPage = () => {
  const preparedEvents   = useMemo(() => filterEvents('준비중'),          [])
  const inProgressEvents = useMemo(() => filterEvents('진행중'),          [])
  const endedEvents      = useMemo(() => filterEvents(['종료', '취소']),  [])

  return { preparedEvents, inProgressEvents, endedEvents }
}
