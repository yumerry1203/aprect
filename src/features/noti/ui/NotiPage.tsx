import { Button } from '@/shared/ui/button'
import { Popup } from '@/shared/ui/popup'
import { Radio } from '@/shared/ui/Radio'
import { useNotiPage } from '../hook/useNotiPage'
import { NOTI_TYPE_META } from '../model/noti.mock'
import { parseNotiMessage } from '../model/noti.utils'
import { NotiPageSkeleton } from './NotiPageSkeleton'
import type { NotiItem } from '../model/noti.types'

// ---------------------------------------------------------------------------
// NotiCard
// ---------------------------------------------------------------------------

const NotiCard = ({
  noti,
  onDetailClick,
}: {
  noti: NotiItem
  onDetailClick: (id: string) => void
}) => (
  <div className="py-40 border-b border-input last:border-b-0 first:pt-0">
    {/* 타입 + 날짜 */}
    <div className="flex items-center justify-between gap-8 mb-16">
      <div className="flex items-center gap-8">
        <div className="flex items-center justify-center w-28 h-28 rounded-full bg-primary-10">
          <img src={NOTI_TYPE_META[noti.type].icon} alt="" className="w-16 h-16" />
        </div>
        <span className="text-m-7 text-primary-100">{NOTI_TYPE_META[noti.type].label}</span>
      </div>
      <span className="text-m-12 text-gray-3">{noti.date}</span>
    </div>

    {/* 행사명 + 메시지 */}
    <p className="text-m-7 text-gray-3 mb-4">{noti.eventName}</p>
    <p className="text-m-5 whitespace-pre-line mb-24">
      {parseNotiMessage(noti.message).map((seg, i) =>
        seg.highlight
          ? <span key={i} className="text-red-500 text-m-4">{seg.text}</span>
          : <span key={i}>{seg.text}</span>
      )}
    </p>

    <Button variant="common" size="default" className="w-full" onClick={() => onDetailClick(noti.id)}>
      자세히 보기
    </Button>
  </div>
)

// ---------------------------------------------------------------------------
// NotiPage
// ---------------------------------------------------------------------------

export const NotiPage = () => {
  const {
    isLoading,
    filter,
    filterOptions,
    notifications,
    isFilterOpen,
    pendingFilter,
    setIsFilterOpen,
    handleFilterButtonClick,
    handlePendingFilterChange,
    handleFilterConfirm,
    handleDetailClick,
  } = useNotiPage()

  // [스켈레톤 정책] 로딩 중에는 스켈레톤 UI 표시
  if (isLoading) return <NotiPageSkeleton />

  const currentFilterLabel = filterOptions.find((o) => o.value === filter)?.label ?? '전체 행사'
  const hasNotifications = notifications.length > 0

  return (
    <div className="flex flex-col h-full">
      {/* 필터 버튼 */}
      <div className="p-24 pb-0">
        <Button
          variant="muted"
          size="lg"
          className="w-full justify-between px-24 text-m-6 text-gray-4"
          onClick={handleFilterButtonClick}
        >
          {currentFilterLabel}
          <img src="/images/common/icon_nav_arrow_down.svg" alt="" className="w-16 h-16" />
        </Button>
      </div>

      {/* 알림 목록 */}
      <div className="flex-1 p-24">
        {hasNotifications ? (
          notifications.map((noti) => (
            <NotiCard key={noti.id} noti={noti} onDetailClick={handleDetailClick} />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center h-full gap-24">
            <img src="/images/icons/icon_noti_empty.svg" alt="알림 없음" className="w-160 h-124" />
            <p className="text-m-8 text-gray-3">새로운 소식이 없습니다.</p>
          </div>
        )}
      </div>

      {/* 하단 안내 - 데이터 있을 때만 표시 */}
      {hasNotifications && (
        <div className="text-center">
          <p className="text-m-11 text-gray-4">최근 30일 이내 알림만 확인할 수 있어요.</p>
        </div>
      )}

      {/* 행사 필터 팝업 */}
      <Popup
        variant="half"
        title="행사 목록"
        open={isFilterOpen}
        onOpenChange={setIsFilterOpen}
        confirmText="확인"
        onConfirm={handleFilterConfirm}
      >
        <div className="px-24 pb-4">
          <div className="h-[12rem] overflow-y-auto">
            <Radio items={filterOptions} value={pendingFilter} onChange={handlePendingFilterChange} />
          </div>
        </div>
      </Popup>
    </div>
  )
}

NotiPage.displayName = 'NotiPage'
