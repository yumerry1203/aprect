import { cn } from '@/shared/lib/utils'

type SkeletonTextTone = 'default' | 'onMuted'

interface SkeletonTextProps {
  /** Tailwind width class (e.g. 'w-full', 'w-1/2', 'w-32') */
  width?: string
  /** Tailwind height class (e.g. 'h-12', 'h-16', 'h-20') */
  height?: string
  /** 배경 톤 (부모 배경색에 따라 선택) */
  tone?: SkeletonTextTone
  className?: string
}

const SKELETON_TEXT_TONE_CLASS: Record<SkeletonTextTone, string> = {
  default:
    "bg-muted before:bg-gradient-to-r before:from-transparent before:via-[#EAECF0] before:to-transparent",
  onMuted:
    "bg-[#EAECF0] before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent",
}

/**
 * 텍스트 줄 placeholder
 * 기본: 가로 full, 세로 16px, 4px 둥근 모서리
 */
export const SkeletonText = ({
  width = 'w-full',
  height = 'h-28',
  tone = 'default',
  className,
}: SkeletonTextProps) => (
  <div
    className={cn(
      "relative overflow-hidden rounded-[8px] before:absolute before:inset-0 before:content-[''] before:-translate-x-full before:animate-shimmer",
      SKELETON_TEXT_TONE_CLASS[tone],
      width,
      height,
      className,
    )}
  />
)

SkeletonText.displayName = 'SkeletonText'
