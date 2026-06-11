import { cn } from '@/shared/lib/utils'
import { Button } from '@/shared/ui/button'
import type { Option } from '@/features/events/model/eventDetail.type'


interface OptionCardProps {
  item: Option
}
export const OptionCard = (
  { item }: OptionCardProps
) => {

  return (
    <div className='rounded-[16px] border border-input p-20 w-full bg-white'>
      <div className="flex justify-between items-start">
        <div className="text-m-6">{item.title}</div>
        <Button
          variant="muted"
          size="sm"
          className="text-gray-1 min-w-47"
        >
          {item.option ? '변경' : '선택'}
        </Button>        
      </div>
      <div
        className={cn(
          'text-m-7 text-gray-4 mt-4',
          item.option && 'text-primary text-m-6'
        )}
      >{item.option ? item.option : '미선택'}</div>
      <div className="flex gap-12 text-m-10 py-8 px-16 mt-16 bg-disabled rounded-lg">
        <div className="text-m-11 text-gray-2">접수 마감일</div>
        {item.date}
      </div>
    </div>
  )
}