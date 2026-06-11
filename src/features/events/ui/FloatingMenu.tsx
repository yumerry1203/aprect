import { cn } from '@/shared/lib/utils'
import { useFloatingMenu, type FloatingMenuItem } from '@/features/events/hook/useFloatingMenu'

export interface FloatingMenuProps {
  menuItems?: FloatingMenuItem[]
}

/**
 * 플로팅 메뉴 컴포넌트
 * 하단 오른쪽에 플로팅 버튼과 메뉴 패널을 표시합니다.
 */
export const FloatingMenu = ({ menuItems }: FloatingMenuProps) => {
  const {
    isMenuOpen,
    menuItems: items,
    handleMenuToggle,
    handleOverlayClick,
    handleMenuItemClick,
  } = useFloatingMenu(menuItems)

  return (
    <>
      {/* Dim Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-[100] bg-[#1A1A1A60]"
          onClick={handleOverlayClick}
          aria-hidden="true"
        />
      )}
      {/* 플로팅 버튼 및 메뉴 패널 */}
      <div className="fixed bottom-80 right-24 z-[101] flex flex-col items-end gap-8">
        {/* 메뉴 패널 */}
        {isMenuOpen && (
          <div className="flex flex-col gap-8">
            {items.map((item, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleMenuItemClick(item.onClick)}
                className="flex items-center gap-12"
              >
                {typeof item.label === 'string' ? (
                  <span className="text-white text-m-6 flex-1">{item.label}</span>
                ) : (
                  <div className="flex flex-col flex-1">
                    {item.label}
                  </div>
                )}
                <div
                  className="w-56 h-56 rounded-full bg-primary flex items-center justify-center flex-shrink-0"
                  style={{ boxShadow: '0 0 8px 0 rgba(0, 0, 0, 0.08)' }}
                >
                  <img
                    src={item.icon}
                    alt={typeof item.label === 'string' ? item.label : '메뉴'}
                    className="w-20 h-20"
                  />
                </div>
              </button>
            ))}
          </div>
        )}

        {/* 플로팅 버튼 */}
        <button
          type="button"
          onClick={handleMenuToggle}
          className={cn(
            "w-56 h-56 flex items-center rounded-full justify-center text-white backdrop-blur-[4px]",
            "transition-transform"
          )}
          style={{ backgroundColor: 'rgba(26, 26, 26, 0.80)' }}
          aria-label={isMenuOpen ? "메뉴 닫기" : "메뉴 열기"}
        >
          <img
            src="/images/icons/icon_cross.svg"
            alt={isMenuOpen ? "닫기" : "메뉴"}
            className={cn(
              "w-24 h-24 transition-transform duration-100",
              isMenuOpen ? "rotate-[135deg]" : "rotate-90"
            )}
          />
        </button>
      </div>
    </>
  )
}

FloatingMenu.displayName = "FloatingMenu"
