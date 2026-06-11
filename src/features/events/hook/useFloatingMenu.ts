import { useState, useCallback } from 'react'

export interface FloatingMenuItem {
  label: string | React.ReactNode
  icon: string
  onClick?: () => void
}

export const DEFAULT_MENU_ITEMS: FloatingMenuItem[] = [
  {
    label: '교통',
    icon: '/images/icons/icon_train.svg',
  },
  {
    label: '객실',
    icon: '/images/icons/icon_chair.svg',
  },
  {
    label: '코스',
    icon: '/images/icons/icon_course.svg',
  },
]

/**
 * 플로팅 메뉴 상태 및 핸들러를 관리하는 hook
 */
export const useFloatingMenu = (menuItems: FloatingMenuItem[] = DEFAULT_MENU_ITEMS) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleMenuToggle = useCallback(() => {
    setIsMenuOpen(prev => !prev)
  }, [])

  const handleOverlayClick = useCallback(() => {
    setIsMenuOpen(false)
  }, [])

  const handleMenuItemClick = useCallback((onClick?: () => void) => {
    onClick?.()
    setIsMenuOpen(false)
  }, [])

  return {
    isMenuOpen,
    menuItems,
    handleMenuToggle,
    handleOverlayClick,
    handleMenuItemClick,
  }
}
