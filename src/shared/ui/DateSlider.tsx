import { generateDays } from "@/shared/lib/generateDays"
import { cn } from "@/shared/lib/utils"

interface DateSliderProps {
  selectedDate: Date
  onChange: (date: Date) => void
}

interface DateSliderProps {
  anchorDate: Date       // 리스트 기준 (고정)
  selectedDate: Date     // 선택된 날짜
  onChange: (date: Date) => void
}

export const DateSlider = ({ selectedDate, onChange, anchorDate }: DateSliderProps) => {
  const days = generateDays(anchorDate, 0, 14)
  return (
    <div className="flex gap-12 overflow-x-auto scrollbar-hide">
      {days.map((item) => {
        const active =
          item.full.toDateString() === selectedDate.toDateString()

        return (
          <button
            key={item.full.toISOString()}
            onClick={() => onChange(item.full)}
            className={cn(
              "min-w-80 h-80 rounded-xl border border-input flex flex-col items-center justify-center transition-all",
              active
                ? "bg-primary text-white border-emerald-500"
                : "bg-white text-gray-700"
            )}
          >
            <span className="text-body-4">{item.day}</span>
            <span className="text-m-4 mt-4">{item.date}</span>
          </button>
        )
      })}
    </div>
  )
}