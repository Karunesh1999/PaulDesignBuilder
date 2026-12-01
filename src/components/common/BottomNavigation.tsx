import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, Briefcase, LayoutGrid, CalendarCheck } from 'lucide-react'
import { BOTTOM_NAV_ITEMS } from '../../data/navigation'
import type { NavigationItem } from '../../types'

const ICON_MAP: Record<NavigationItem['iconName'], React.ComponentType<{ className?: string }>> = {
  home: Home,
  services: Briefcase,
  portfolio: LayoutGrid,
  consult: CalendarCheck,
}

export const BottomNavigation: React.FC = () => {
  const { pathname } = useLocation()

  const isTabActive = (path: string) => {
    if (path === '/') return pathname === '/'
    return pathname === path || pathname.startsWith(`${path}/`)
  }

  return (
    <nav
      aria-label="Primary bottom navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#101B25] border-t border-white/10 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-4 h-16 max-w-md mx-auto">
        {BOTTOM_NAV_ITEMS.map((item) => {
          const Icon = ICON_MAP[item.iconName]
          const active = isTabActive(item.path)

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center gap-1 transition-colors ${
                active ? 'text-[#C6A15B]' : 'text-white/80 hover:text-white'
              }`}
            >
              <Icon
                className={`w-5 h-5 transition-transform ${active ? 'scale-105' : ''}`}
              />
              <span
                className={`text-[10px] leading-none tracking-wide ${
                  active ? 'font-semibold text-[#C6A15B]' : 'font-medium text-white/75'
                }`}
              >
                {item.label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
