import * as React from "react"
import { cn } from "@/shared/lib/utils"

export interface RadioCardItem {
  /**
   * 값
   */
  value: string
  /**
   * 라벨 텍스트
   */
  label: string
  /**
   * 아이콘 (React 노드)
   */
  icon?: React.ReactNode
  /**
   * 활성화(체크) 상태 아이콘 (React 노드)
   */
  iconActive?: React.ReactNode
  /**
   * 부가 설명
   */
  description?: string
  /**
   * 비활성화
   */
  disabled?: boolean
}

export interface RadioCardGroupProps {
  /**
   * 라디오 카드 아이템 목록
   */
  items: RadioCardItem[]
  /**
   * 현재 선택된 값
   */
  value?: string
  /**
   * 값 변경 콜백
   */
  onChange?: (value: string) => void
  /**
   * 그리드 열 개수 (기본: 2)
   */
  columns?: 1 | 2 | 3 | 4
  /**
   * 추가 클래스명
   */
  className?: string
  itemClassName?: string 
  /**
   * 비활성화
   */
  disabled?: boolean
  /**
   * name 속성 (form에서 사용)
   */
  name?: string
  /**
   * 카드 유형
   */
  variant?: string
}

const columnClasses = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
}

/**
 * RadioCardGroup
 * 
 * 카드 스타일의 라디오 버튼 그룹
 * - 아이콘 + 라벨로 구성된 카드 형태
 * - 그리드 레이아웃 지원 (1~4열)
 * - Combobox, Popup처럼 간단하게 사용
 */
export const RadioCardGroup = ({
  items,
  value,
  onChange,
  columns = 2,
  className,
  itemClassName,
  disabled = false,
  name,
}: RadioCardGroupProps) => {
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
        'grid gap-12',
        columnClasses[columns],
        className
      )}
    >
      {items.map((item) => {
        const isChecked = value === item.value
        const isDisabled = item.disabled || disabled

        return (
          <label
            key={item.value}
            className={cn(
              // 기본 스타일
              "relative flex flex-col items-center justify-center",
              "rounded-lg transition-colors box-border",
              "outline-none",
              
              // 기본 상태 (1px border)
              "border border-border bg-background",
              
              // checked 상태 (2px 그라데이션 border)  
              isChecked && "border-2 border-primary-gradient",
              
              // 커서
              isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
              
              // 패딩 조정
              isChecked ? 'p-[calc(1.6rem-1px)]' : 'p-16',
              
              itemClassName
            )}
          >
            {/* input */}
            <input
              type="radio"
              name={groupName}
              value={item.value}
              checked={isChecked}
              onChange={() => handleChange(item.value)}
              disabled={isDisabled}
              className="sr-only"
            />

            {/* 아이콘 */} 
            {(item.icon || item.iconActive) && (
              <div className="mb-4">
                {isChecked && item.iconActive ? item.iconActive : item.icon}
              </div>
            )}
            
            {/* 라벨 */}
            <div className={cn(
              "text-body-1 transition-colors",
              isChecked ? "text-foreground" : "text-disabled-foreground",
            )}>
              {item.label}
              
            </div>
            
            {/* 설명 (선택사항) */}
            {item.description && (
              <div className="mt-4 text-body-6 text-muted-foreground text-center">
                {item.description}
              </div>
            )}
          </label>
        )
      })}
    </div>
  )
}
