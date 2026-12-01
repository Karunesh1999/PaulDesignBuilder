import React from 'react'
import { Header } from './Header'
import { BottomNavigation } from './BottomNavigation'

interface PageLayoutProps {
  children: React.ReactNode
  title?: string
  subtitle?: string
  showBack?: boolean
  fallbackPath?: string
  showBottomNav?: boolean
  noPadding?: boolean
}

export const PageLayout: React.FC<PageLayoutProps> = ({
  children,
  title,
  subtitle,
  showBack = false,
  fallbackPath = '/',
  showBottomNav = true,
  noPadding = false,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#20252A]">
      <Header
        title={title}
        subtitle={subtitle}
        showBack={showBack}
        fallbackPath={fallbackPath}
      />

      <main
        className={`flex-1 w-full max-w-5xl mx-auto ${
          noPadding ? '' : 'px-4 py-5'
        } ${showBottomNav ? 'pb-24 md:pb-10' : 'pb-10'}`}
      >
        {children}
      </main>

      {showBottomNav && <BottomNavigation />}
    </div>
  )
}
