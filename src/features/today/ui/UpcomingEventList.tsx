import { Swiper, SwiperSlide } from 'swiper/react'
import { EventCard } from "@/features/events/ui/EventCard"
import { useEventListPage } from "@/features/events/hook/useEventListPage"
import { Pagination } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/pagination'

export const UpcomingEventList = () => {
  const { preparedEvents } = useEventListPage()

  return (
    <div className="mt-32">
      <div className="text-m-2 mb-24">
        기대되는 <div className="inline text-primary">행사</div>가<br/>
        다가오고 있어요😊
      </div>
      <div className="relative">
        <img 
          src="/images/common/icon_schedule_clock.svg" 
          className="absolute right-[10%] bottom-[calc(100%-18px)]"  
        />
        <Swiper
          modules={[Pagination]}
          spaceBetween={24}
          centeredSlides
          slidesPerView={1.2}
          pagination={{ 
            el: '.custom-pagination',
            clickable: true 
          }}
          className="!pb-10"
        >
          {preparedEvents.map((event) => (
            <SwiperSlide key={event.id}>
              <EventCard 
                event={event}
                isDday={true}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="custom-pagination flex justify-center mt-4" />
    </div>
  )
}

UpcomingEventList.displayName = 'UpcomingEventList'