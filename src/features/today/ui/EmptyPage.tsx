

export const EmptyPage = () => {
  return (
    <div className="flex flex-col flex-1 items-center justify-center gap-24 mt-60">
      <img src="/images/common/icon_empty_search.svg" />
      <div className="text-gray-3 text-body-2">오늘 진행되는 행사가 없습니다.</div>
    </div>
  )
}

EmptyPage.displayName = 'EmptyPage'