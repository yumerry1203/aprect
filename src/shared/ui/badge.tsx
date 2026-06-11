import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/shared/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-sm border px-8 py-3 text-body-4 font-medium transition-colors",
  {
    variants: {
      variant: {
        // 기본 �??�태
        default: "border-transparent bg-disabled text-gray-2",
        disabled: "border-transparent bg-disabled text-gray-4 cursor-not-allowed",
        outline: "border-gray-3 text-gray-2 bg-transparent",
        
        // Primary (Green) 계열
        primary: "border-transparent bg-primary text-primary-foreground",
        "primary-light": "border-transparent bg-primary-10 text-primary",
        "primary-outline": "border-primary text-primary bg-transparent",
        
        // Secondary (Blue) 계열
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        "secondary-light": "border-transparent bg-secondary-10 text-secondary",
        "secondary-outline": "border-secondary text-secondary bg-transparent",
        
        // Common 계열
        common: "border-transparent bg-gray-1 text-primary-foreground",
        "common-outline": "border-gray-1 text-gray-1 bg-transparent",
        
        // Semantic 계열
        success: "border-transparent bg-point-success text-white",
        destructive: "border-transparent bg-destructive text-white",
        
        // ?�위 ?�환??(기존 코드 지??
        greenDeep: "border-transparent bg-primary text-primary-foreground",
        greenLight: "border-transparent bg-primary-10 text-primary",
        greenBorder: "border-primary text-primary bg-transparent",
        blueDeep: "border-transparent bg-secondary text-secondary-foreground",
        blueLight: "border-transparent bg-secondary-10 text-secondary",
        blueBorder: "border-secondary text-secondary bg-transparent",
        gray: "border-transparent bg-disabled text-gray-2",
        green: "border-transparent bg-secondary-10 text-secondary",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export type BadgeVariant = NonNullable<BadgeProps['variant']>

export const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant, ...props }, ref) => {
    return (
      <div 
        ref={ref} 
        className={cn(badgeVariants({ variant }), className)} 
        {...props} 
      />
    )
  }
)
Badge.displayName = "Badge"

export { badgeVariants }

