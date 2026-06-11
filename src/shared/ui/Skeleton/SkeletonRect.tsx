import { cn } from '@/shared/lib/utils'

interface SkeletonRectProps {
  /** Tailwind width class (e.g. 'w-full', 'w-48') */
  width?: string
  /** Tailwind height class (e.g. 'h-48', 'h-200') */
  height?: string
  /** Tailwind rounded class (e.g. 'rounded-8', 'rounded-[12px]', 'rounded-none') */
  rounded?: string
  className?: string
}

/**
 * 사각형 블록 placeholder
 * 이미지·카드·버튼·맵 등 면적이 있는 요소에 사용
 */
export const SkeletonRect = ({
  width = 'w-full',
  height = 'h-40',
  rounded = 'rounded-lg',
  className,
}: SkeletonRectProps) => (
  <div
    className={cn(
      "relative overflow-hidden bg-muted rounded-[12px] before:absolute before:inset-0 before:content-[''] before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-[#EAECF0] before:to-transparent before:animate-shimmer",
      width,
      height,
      rounded,
      className,
    )}
  />
)

SkeletonRect.displayName = 'SkeletonRect'
