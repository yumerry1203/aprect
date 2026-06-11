import { useLocation, useNavigate } from "@tanstack/react-router"
import { MENU_ITEMS } from "@/shared/config/menu"

/**
 * 상단 헤더
 * 모바일 앱 스타일 헤더
 */
export const Header = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const pathname = location.pathname

  // 현재 경로에 맞는 메뉴 아이템 찾기
  const currentMenuItem = MENU_ITEMS.find(item => {
    if (item.path === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(item.path)
  }) 

  const headerLabel = currentMenuItem?.label || ''
  const isMyInfoPage = pathname === '/myinfo' || pathname.startsWith('/myinfo/')

  const handleSettingsClick = () => {
    navigate({ to: '/myinfo/settings' })
  }

  return (
    <header className="flex items-end justify-between fixed top-0 left-0 right-0 max-w-[600px] h-60 px-24 mx-auto bg-white z-50">
      <div className="text-m-2">
        {headerLabel}
      </div>
      {/* 우측 액션 */}
      <div>
        {isMyInfoPage && (
          <button
            type="button"
            onClick={handleSettingsClick}
            className="flex items-center justify-center mb-3"
            aria-label="설정"
          >
            <img
              src="/images/icons/icon_setting.svg"
              alt="설정"
              className="w-24 h-24"
            />
          </button> 
        )}
      </div>
    </header>
  )
}
Header.displayName = "Header"
  