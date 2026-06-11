import { cn } from '@/shared/lib/utils'

/**
 * 날씨 컴포넌트
 */
interface WeatherProps {
  className?:string
}
export const Weather = ({className}:WeatherProps) => {

  return (
    <>
      <div className={cn("flex justify-between px-20 py-12", className)}>
        <div>
          <div className="text-m-4">제주특별자치도</div>
          <div className="text-m-11 text-gray-3">대한민국</div>
          <div className="flex gap-9 text-m-8 text-gray-2 mt-4">
            <div>최고 : 19°</div>
            <div>최저 : 0°</div>
          </div>
        </div>
        <div className="flex flex-col items-center gap-8">
          <img src="/images/common/img_weather_sunny.svg" className="w-52 h-52" />
          <span className="text-m-9 text-secondary">맑음</span>
        </div>
      </div>

    </>
  )
}
Weather.displayName = 'Weather'