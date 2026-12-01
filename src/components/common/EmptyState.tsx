import React from 'react'
import { FolderSearch } from 'lucide-react'
import { PrimaryButton } from './PrimaryButton'

interface EmptyStateProps {
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  onAction,
}) => {
  return (
    <div className="rounded-2xl bg-white border border-[#D9DAD5] p-6 text-center flex flex-col items-center">
      <div className="w-11 h-11 rounded-full bg-[#EAEDEB] flex items-center justify-center text-[#172431] mb-3">
        <FolderSearch className="w-5 h-5" />
      </div>
      <h3 className="text-base font-semibold text-[#172431]">{title}</h3>
      <p className="text-xs text-[#6F7880] mt-1 max-w-xs leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <PrimaryButton variant="outline" onClick={onAction} className="mt-4 py-2 px-4 text-xs">
          {actionLabel}
        </PrimaryButton>
      )}
    </div>
  )
}
