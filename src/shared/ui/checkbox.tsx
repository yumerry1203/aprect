import * as React from "react"
import { Check } from "lucide-react"
import { cva } from "class-variance-authority"
import { cn } from "@/shared/lib/utils"

const checkboxVariants = cva([
  // 기본 스타일
  "peer w-20 h-20 shrink-0 rounded-sm border outline-none cursor-pointer",
  "border-input bg-background",
  "flex items-center justify-center",
  // hover
  "hover:border-primary",
  // disabled 상태
  "disabled:cursor-not-allowed disabled:border-input disabled:bg-disabled",
])

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /**
   * 에러 상태
   */
  error?: boolean
  /**
   * 라벨 텍스트
   */
  label?: React.ReactNode
}

/**
 * Checkbox 컴포넌트
 * 
 * 순수 Tailwind 기반 체크박스 (RN 전환 고려)
 */
const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, error, disabled, checked, onChange, label, id, ...props }, ref) => {
    const [isChecked, setIsChecked] = React.useState(checked ?? false)

    // controlled/uncontrolled 지원
    React.useEffect(() => {
      if (checked !== undefined) {
        setIsChecked(checked)
      }
    }, [checked])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (disabled) return
      
      if (checked === undefined) {
        setIsChecked(e.target.checked)
      }
      onChange?.(e)
    }

    const checkboxId = id || React.useId()

    return (
      <label 
        htmlFor={checkboxId}
        className={cn(
          "inline-flex items-center gap-12",
          disabled ? "cursor-not-allowed" : "cursor-pointer"
        )}
      >
        {/* 숨겨진 실제 input */}
        <input
          ref={ref}
          type="checkbox"
          id={checkboxId}
          checked={isChecked}
          onChange={handleChange}
          disabled={disabled}
          className="sr-only"
          aria-invalid={error}
          {...props}
        />
        
        {/* 커스텀 체크박스 UI */}
        <span
          className={cn(
            checkboxVariants(),
            isChecked && "bg-primary border-primary",
            isChecked && disabled && "bg-disabled border-input",
            error && "border-destructive",
            className
          )}
        >
          {isChecked && (
            <Check 
              className={cn(
                "w-14 h-14",
                disabled ? "text-muted-foreground" : "text-primary-foreground"
              )} 
            />
          )}
        </span>

        {/* 라벨 */}
        {label && (
          <span className={cn(
            "text-m-11 text-gray-2",
            disabled && "text-disabled-foreground"
          )}>
            {label}
          </span>
        )}
      </label>
    )
  }
)
Checkbox.displayName = "Checkbox"

export { Checkbox, checkboxVariants }
