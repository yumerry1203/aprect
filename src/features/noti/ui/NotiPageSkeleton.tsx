import { SkeletonText, SkeletonRect } from '@/shared/ui/Skeleton'

/**
 * APP_NOTI_01_P — 알림 페이지 스켈레톤
 *
 * 알림 카드 레이아웃 가이드:
 *   ① 아이콘(w-28) + 타입 라벨 / 우측 날짜
 *   ② 행사명 텍스트
 *   ③ 메시지 텍스트 3줄
 *   ④ 하단 전체폭 버튼
 */

const NotiCardSkeleton = () => (
  <div className="py-40 border-b border-muted last:border-b-0 first:pt-0">
    {/* ① 타입 아이콘 + 라벨 / 날짜 */}
    <div className="flex items-center justify-between gap-8 mb-16">
      <div className="flex items-center gap-8">
        <SkeletonText width="w-28" />
        <SkeletonText width="w-60" />
      </div>
      <SkeletonText width="w-100" />
    </div>

    {/* ② 행사명 */}
    <SkeletonText width="w-[16rem]" className="mb-8" />

    {/* ③ 메시지 2줄 */}
    <div className="space-y-8 mb-24">
      <SkeletonText width="w-full" />
      <SkeletonText width="w-full" />
      <SkeletonText width="w-full" />
    </div>

    {/* ④ 버튼 */}
    <SkeletonRect height="h-40"/>
  </div>
)

export const NotiPageSkeleton = () => (
  <div className="flex flex-col h-full">
    {/* 필터 버튼 */}
    <div className="p-24 pb-0">
      <SkeletonRect height="h-56" />
    </div>

    {/* 알림 카드 3개 */}
    <div className="flex-1 p-24">
      <NotiCardSkeleton />
      <NotiCardSkeleton />
      <NotiCardSkeleton />
    </div>
  </div>
)

NotiPageSkeleton.displayName = 'NotiPageSkeleton'
