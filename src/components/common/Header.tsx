import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone, ChevronRight } from 'lucide-react'
import { BackButton } from './BackButton'
import { COMPANY_INFO } from '../../data/company'
import { DRAWER_MENU_SECTIONS } from '../../data/navigation'

interface HeaderProps {
  title?: string
  subtitle?: string
  showBack?: boolean
  fallbackPath?: string
}

export const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  showBack = false,
  fallbackPath = '/',
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#172431] text-white border-b border-white/10 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
          {/* Left: Back button or Brand wordmark */}
          <div className="flex items-center gap-2.5 min-w-0">
            {showBack ? (
              <>
                <BackButton fallbackPath={fallbackPath} />
                <div className="min-w-0">
                  {title && (
                    <h1 className="font-serif-heading text-base font-semibold text-white truncate leading-tight">
                      {title}
                    </h1>
                  )}
                  {subtitle && (
                    <p className="text-[11px] text-[#D8BB83] truncate leading-tight">
                      {subtitle}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <Link to="/" className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-[#C6A15B]/15 border border-[#C6A15B]/50 flex items-center justify-center shrink-0">
                  <span className="font-serif-heading text-sm font-bold text-[#C6A15B]">P</span>
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold tracking-[0.14em] text-white uppercase leading-none">
                    {COMPANY_INFO.shortName}
                  </p>
                  <p className="text-[10px] tracking-[0.22em] text-[#C6A15B] uppercase mt-0.5 leading-none">
                    {COMPANY_INFO.subtitle}
                  </p>
                </div>
              </Link>
            )}
          </div>

          {/* Desktop Top Navigation (only visible on md+ screens outside mobile frame) */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-medium">
            <Link
              to="/"
              className={`hover:text-[#D8BB83] transition-colors ${
                pathname === '/' ? 'text-[#C6A15B]' : 'text-white/85'
              }`}
            >
              Home
            </Link>
            <Link
              to="/services"
              className={`hover:text-[#D8BB83] transition-colors ${
                pathname.startsWith('/services') ? 'text-[#C6A15B]' : 'text-white/85'
              }`}
            >
              Services
            </Link>
            <Link
              to="/portfolio"
              className={`hover:text-[#D8BB83] transition-colors ${
                pathname.startsWith('/portfolio') ? 'text-[#C6A15B]' : 'text-white/85'
              }`}
            >
              Portfolio
            </Link>
            <Link
              to="/about"
              className={`hover:text-[#D8BB83] transition-colors ${
                pathname === '/about' ? 'text-[#C6A15B]' : 'text-white/85'
              }`}
            >
              About
            </Link>
            <Link
              to="/consultation"
              className="rounded-lg bg-[#C6A15B] text-[#101B25] px-3.5 py-1.5 font-semibold hover:bg-[#D8BB83] transition-colors"
            >
              Consult
            </Link>
          </nav>

          {/* Right: Quick Call & Menu Drawer Trigger */}
          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href={COMPANY_INFO.phoneHref}
              aria-label={`Call ${COMPANY_INFO.phoneDisplay}`}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 text-[#D8BB83] hover:bg-white/20 transition"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 text-white hover:bg-white/20 transition"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-Over Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-[#101B25]/70 backdrop-blur-[2px]"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 w-[85%] max-w-xs h-full bg-[#172431] text-white flex flex-col shadow-2xl border-l border-white/10">
            <div className="px-4 h-14 flex items-center justify-between border-b border-white/10 shrink-0">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-white">
                  {COMPANY_INFO.name}
                </p>
                <p className="text-[10px] text-[#C6A15B]">Downers Grove, IL</p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-5">
              {DRAWER_MENU_SECTIONS.map((section) => (
                <div key={section.title}>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C6A15B] mb-2">
                    {section.title}
                  </p>
                  <div className="space-y-1">
                    {section.links.map((item) => {
                      const active = pathname === item.path
                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={() => setDrawerOpen(false)}
                          className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                            active
                              ? 'bg-[#C6A15B] text-[#101B25] font-semibold'
                              : 'text-white/85 hover:bg-white/10'
                          }`}
                        >
                          <span>{item.label}</span>
                          <ChevronRight className="w-3.5 h-3.5 opacity-70" />
                        </Link>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-white/10 bg-[#101B25] shrink-0">
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex items-center justify-center gap-2 w-full rounded-xl bg-[#C6A15B] text-[#101B25] py-2.5 text-xs font-semibold hover:bg-[#D8BB83] transition"
              >
                <Phone className="w-3.5 h-3.5" />
                Call {COMPANY_INFO.phoneDisplay}
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
