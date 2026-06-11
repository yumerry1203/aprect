import { Link, useLocation } from '@tanstack/react-router'
import { cn } from '@/shared/lib/utils'

interface NavItemProps {
  to: string
  iconOn: string
  iconOff: string
  label: string
  isActive: boolean
}

const NavItem = ({ to, iconOn, iconOff, label, isActive }: NavItemProps) => {
  return (
    <Link
      to={to}
      className={cn(
        'flex flex-col items-center justify-center gap-4 flex-1 h-full',
      )}
    >
      <img 
        src={isActive ? iconOn : iconOff} 
        alt={label}
        className="w-24 h-24"
      />
      <div className={cn(
        'text-foreground text-m-6',
        isActive ? 'text-foreground text-m-9' : 'text-gray-4 text-m-10'
      )}>{label}</div>
    </Link>
  )
}

/**
 * 하단 네비게이션 
 * 모바일 앱 스타일 탭 바
 */
export const BottomNav = () => {
  const location = useLocation()
  const pathname = location.pathname

  const navItems = [
    { 
      to: '/events', 
      iconOn: '/images/icons/icon_event_on.svg', 
      iconOff: '/images/icons/icon_event_off.svg', 
      label: '행사' 
    },
    { 
      to: '/home', 
      iconOn: '/images/icons/icon_today_on.svg', 
      iconOff: '/images/icons/icon_today_off.svg', 
      label: 'TODAY' 
    },
    { 
      to: '/noti', 
      iconOn: '/images/icons/icon_alarm_on.svg', 
      iconOff: '/images/icons/icon_alarm_off.svg', 
      label: '알림' 
    },
    { 
      to: '/myinfo', 
      iconOn: '/images/icons/icon_human_on.svg', 
      iconOff: '/images/icons/icon_human_off.svg', 
      label: '내정보' 
    },
  ]

  return (
    <nav 
      className="fixed bottom-0 left-0 right-0 h-64 z-50 safe-area-bottom border-t border-disabled-background bg-white shadow-[0_-8px_8px_0_rgba(0,0,0,0.04)] backdrop-blur-[5px]"
    >
      <div className="flex items-center h-full">
        {navItems.map((item) => (
          <NavItem
            key={item.to}  
            to={item.to}
            iconOn={item.iconOn}
            iconOff={item.iconOff}
            label={item.label}
            isActive={pathname.startsWith(item.to)}
          />
        ))}
      </div>
    </nav>
  )
}
BottomNav.displayName = "BottomNav"
