import { useState, useRef, useEffect } from 'react'
import { cn } from '@/shared/lib/utils'
import { Button } from './button'

interface Option {
  label: string
  value: string
}

interface ComboBoxProps {
  options: Option[]
  value?: string
  onChange?: (value: string) => void
  placeholder?: string
  className?: string
}

export const ComboBox = ({
  options,
  value,
  onChange,
  placeholder = '단체복을 선택해 주세요',
  className,
}: ComboBoxProps) => {
  const [open, setOpen] = useState(false)
  const wrapperRef = useRef<HTMLDivElement>(null)

  const selected = options.find((opt) => opt.value === value)

  // 외부 클릭 시 닫기
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div ref={wrapperRef} className={cn('relative w-full  text-m-8', className)}>
      {/* 선택 영역 */}
      
      <Button
        variant="muted"
        size="lg"
        className={cn(
          "w-full justify-between px-24",
          open && 'border-primary-gradient'
        )}
        onClick={() => setOpen((prev) => !prev)}
      >
        {selected ? selected.label : placeholder}
        <img 
          src="/images/common/icon_nav_arrow_down.svg"
          className={cn(
            "w-16 h-16 transition-transform duration-200", 
            open ? "rotate-180" : "rotate-0"
          )} 
        />
      </Button>

      {/* 드롭다운 */}
        <div 
          className={cn(
          "z-10 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-md origin-top transition-all duration-200",
          "max-h-[184px]",
          open ? "h-full opacity-100" : "h-0 opacity-0"
        )}>
          {/* 옵션 리스트 */}
          <ul className="h-full overflow-y-auto p-8">
            {options.map((opt) => (
              <li
                key={opt.value}
                onClick={() => {
                  onChange?.(opt.value)
                  setOpen(false)
                }}
                className={cn(
                  "px-16 py-14",
                  value === opt.value ? "text-primary text-m-7" : "text-gray-2"
                )}
              >
                {opt.label}
              </li>
            ))}
          </ul>
        </div>
    </div>
  )
}