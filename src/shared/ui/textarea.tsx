import * as React from "react"
import { cn } from "@/shared/lib/utils"

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean
  showCharCount?: boolean // Î¨∏Ïûê Ïπ¥Ïö¥???úÏãú ?¨Î?
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, showCharCount, value, maxLength, ...props }, ref) => {
    const hasError = error ?? (props["aria-invalid"] === true || props["aria-invalid"] === "true")
    const shouldShowCharCount = showCharCount && maxLength !== undefined
    const currentLength = typeof value === 'string' ? value.length : 0

    return (
      <div className="relative w-full">
        <textarea
          className={cn(
            "flex w-full rounded-lg border bg-background transition-colors",
            "ring-offset-background focus-visible:outline-none",
            "placeholder:text-disabled-foreground",
            "disabled:cursor-not-allowed disabled:bg-disabled disabled:text-disabled-foreground",
            "text-body-1 p-20",
            "resize-none",
            hasError
              ? "border-destructive focus-visible:border-destructive focus-visible:ring-0"
              : "border-input focus-visible:border-primary-gradient focus-visible:ring-0 focus-visible:px-19 focus-visible:py-19",
            className
          )}
          ref={ref}
          value={value}
          maxLength={maxLength}
          {...props}
        />
        {shouldShowCharCount && (
          <div className="absolute bottom-20 right-20 text-body-4">
            <span>{currentLength}</span> / <span className="text-gray-3">{maxLength}</span>
          </div>
        )}
      </div>
    )
  }
)
Textarea.displayName = "Textarea"

export { Textarea }
