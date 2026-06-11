import * as React from 'react'
import { cn } from '@/shared/lib/utils'

export interface RadioItem {
  /** 값 */
  value: string
  /** 라벨 텍스트 */
  label: string
  /** 부가 설명 */
  description?: string
  /** 비활성화 */
  disabled?: boolean
}

export interface RadioGroupProps {
  /** 라디오 아이템 목록 */
  items: RadioItem[]
  /** 현재 선택된 값 */
  value?: string
  /** 값 변경 콜백 */
  onChange?: (value: string) => void
  /** name 속성 */
  name?: string
  /** 레이아웃 타입 */
  variant?: 'default' | 'list'
  /** 그룹 클래스 */
  className?: string
  /** 아이템 클래스 */
  itemClassName?: string
  /** 비활성화 */
  disabled?: boolean
}

/**
 * RadioGroup 컴포넌트
 * - items를 map으로 렌더링
 * - variant: default | list
 */
export const Radio = ({
  items,
  value,
  onChange,
  name,
  variant = 'default',
  className,
  itemClassName,
  disabled = false,
}: RadioGroupProps) => {
  const groupName = name || React.useId()

  const handleChange = (itemValue: string) => {
    if (!disabled) {
      onChange?.(itemValue)
    }
  }

  return (
    <div
      role="radiogroup"
      className={cn(
        "flex flex-col",
        variant === 'list' ? 'gap-16' : 'gap-20',
        className
      )}
    >
      {items.map((item) => {
        const isChecked = value === item.value
        const isDisabled = disabled || item.disabled

        return (
          <label
            key={item.value}
            className={cn(
              "flex items-center",
              variant === 'list'
                ? 'gap-16 rounded-lg border-2 border-input p-28 transition-colors box-border outline-none'
                : 'gap-12',
              isChecked && variant === 'list' && 'p-27 border-2 border-primary-gradient',
              isDisabled && 'cursor-not-allowed opacity-50',
              itemClassName,
            )}            
          >
            <input
              type="radio"
              name={groupName}
              value={item.value}
              checked={isChecked}
              onChange={() => handleChange(item.value)}
              disabled={isDisabled}
              className="sr-only peer"
            />
            <span
              className={cn(
                'relative flex h-20 w-20 shrink-0 rounded-full border border-input bg-background transition-colors',
                "before:absolute before:inset-0 before:m-auto before:h-10 before:w-10 before:scale-0 before:rounded-full before:bg-primary before:content-[''] before:transition-transform",
                'peer-checked:border-primary peer-checked:before:scale-100',
                'peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2'
              )}
            />
            <div className="flex flex-col gap-2">
              <span className={cn(
                variant==="list" ? 'text-m-7' : 'text-m-8'
              )}>{item.label}</span>
              {item.description && (
                <span className="text-body-4 text-gray-4">
                  {item.description}
                </span>
              )}
            </div>
          </label>
        )
      })}
    </div>
  )
}

Radio.displayName = 'Radio'
