import React from 'react'
import { Link } from 'react-router-dom'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  actionLabel?: string
  actionTo?: string
  className?: string
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  actionLabel,
  actionTo,
  className = '',
}) => {
  return (
    <div className={`flex items-end justify-between gap-3 ${className}`}>
      <div className="min-w-0">
        {eyebrow && (
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C6A15B] mb-1">
            {eyebrow}
          </p>
        )}
        <h2 className="text-xl sm:text-2xl font-semibold text-[#172431] leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs sm:text-sm text-[#6F7880] mt-1 leading-relaxed">{subtitle}</p>
        )}
      </div>
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="shrink-0 text-xs font-semibold text-[#172431] hover:text-[#C6A15B] border-b border-[#C6A15B] pb-0.5 transition-colors"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  )
}
