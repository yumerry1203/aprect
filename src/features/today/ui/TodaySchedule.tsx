import { Schedule } from "@/features/today/ui/Schedule"
import { ScheduleActionButton } from "./ScheduleActionButton"

export const TodaySchedule = () => {

  return (
    <div className="mt-32">
      <ScheduleActionButton/>
      <Schedule eventId="event-1" scheduleId="schedule-1"/>
    </div>
  )
}

TodaySchedule.displayName = 'TodaySchedule'