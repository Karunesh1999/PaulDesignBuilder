import React from 'react'
import { Link } from 'react-router-dom'

interface PrimaryButtonProps {
  children: React.ReactNode
  to?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  variant?: 'gold' | 'navy' | 'outline'
  fullWidth?: boolean
  disabled?: boolean
  className?: string
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  children,
  to,
  onClick,
  type = 'button',
  variant = 'gold',
  fullWidth = false,
  disabled = false,
  className = '',
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold tracking-wide transition-all active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed'

  const variants: Record<NonNullable<PrimaryButtonProps['variant']>, string> = {
    gold: 'bg-[#C6A15B] text-[#101B25] hover:bg-[#D8BB83] shadow-sm',
    navy: 'bg-[#172431] text-white hover:bg-[#243646] shadow-sm',
    outline: 'border border-[#D9DAD5] bg-white text-[#172431] hover:border-[#C6A15B]',
  }

  const classes = `${base} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  )
}
