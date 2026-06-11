import * as React from "react"
import { cn } from "@/shared/lib/utils"

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * ì§„í–‰ë¥?(0-100)
   */
  value?: number
  /**
   * ìµœë?ê°?
   */
  max?: number
}

/**
 * Progress ì»´í¬?ŒíŠ¸
 * 
 * ?œìˆ˜ Tailwind ê¸°ë°˜ ?„ë¡œê·¸ë ˆ??ë°?(RN ?„í™˜ ê³ ë ¤)
 */
const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value = 0, max = 100, ...props }, ref) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100)

    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        className={cn(
          "relative h-8 w-full overflow-hidden rounded-full bg-muted",
          className
        )}
        {...props}
      >
        <div
          className="h-full bg-primary transition-all duration-300 ease-in-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    )
  }
)
Progress.displayName = "Progress"

export { Progress }
