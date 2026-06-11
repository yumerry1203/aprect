import * as React from "react"
import { cn } from "@/shared/lib/utils"

export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /**
   * 라벨 텍스트
   */
  label?: string
}

/**
 * Switch 컴포넌트
 * 
 * 순수 Tailwind 기반 토글 스위치 (RN 전환 고려)
 */
const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(
  ({ className, checked, onChange, disabled, label, id, ...props }, ref) => {
    const [isChecked, setIsChecked] = React.useState(checked ?? false)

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

    const switchId = id || React.useId()

    return (
      <label 
        htmlFor={switchId}
        className={cn(
          "inline-flex items-center gap-8",
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
        )}
      >
        <input
          ref={ref}
          type="checkbox"
          role="switch"
          id={switchId}
          checked={isChecked}
          onChange={handleChange}
          disabled={disabled}
          className="sr-only"
          {...props}
        />
        
        {/* Switch Track */}
        <span
          className={cn(
            "relative inline-flex h-24 w-44 shrink-0 rounded-full transition-colors",
            isChecked ? "bg-primary" : "bg-input",
            className
          )}
        >
          {/* Switch Thumb */}
          <span
            className={cn(
              "pointer-events-none block h-20 w-20 rounded-full bg-background shadow-lg ring-0 transition-transform",
              "absolute top-2 left-2",
              isChecked && "translate-x-20"
            )}
          />
        </span>

        {label && (
          <span className="text-body-4">
            {label}
          </span>
        )}
      </label>
    )
  }
)
Switch.displayName = "Switch"

export { Switch }
