import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/shared/lib/utils"

const buttonVariants = cva(
  [
    // 공통 스타일
    "inline-flex items-center justify-center transition-colors relative isolate",
    // focus 스타일
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
    // disabled 스타일
    "disabled:bg-disabled disabled:text-disabled-foreground disabled:cursor-not-allowed disabled:border-disabled",
  ],
  {
    variants: {
      // 버튼 스타일
      variant: {
        default: "bg-primary-gradient text-primary-foreground",
        secondary: "bg-primary-100 text-secondary-foreground",
        destructive: "bg-destructive text-destructive-foreground",
        outline: "border border-primary bg-background text-primary",
        common: "border border-common bg-background text-common-foreground",
        muted: "border border-input bg-background text-gray-3",
        ghost: "bg-transparent",
      },
      // 버튼 크기
      size: {
        sm: "h-28 px-12 rounded-sm text-body-8", 
        default: "h-40 px-16 rounded-md text-body-3",
        lg: "h-56 px-16 rounded-lg text-title-8",
        icon: "h-40 w-40 shrink-0 p-0 rounded-md",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ComponentPropsWithoutRef<"button">,
    VariantProps<typeof buttonVariants> {
  /**
   * 로딩 상태
   */
  loading?: boolean
}

/**
 * Button 컴포넌트
 * 
 * 순수 Tailwind 기반 버튼 (RN 전환 고려)
 * - variant: 버튼 스타일
 * - size: 버튼 크기
 * - loading: 로딩 상태
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, disabled, loading, children, type = "button", ...props }, ref) => {
    const isDisabled = disabled || loading

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      >
        {loading ? (
          <span className="flex items-center gap-8">
            <svg 
              className="animate-spin h-16 w-16" 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24"
            >
              <circle 
                className="opacity-25" 
                cx="12" 
                cy="12" 
                r="10" 
                stroke="currentColor" 
                strokeWidth="4"
              />
              <path 
                className="opacity-75" 
                fill="currentColor" 
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            {children}
          </span>
        ) : (
          children
        )}
      </button>
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
