import React from 'react'

interface LoadingStateProps {
  label?: string
}

export const LoadingState: React.FC<LoadingStateProps> = ({ label = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-3" role="status">
      <div className="w-7 h-7 rounded-full border-2 border-[#D9DAD5] border-t-[#C6A15B] animate-spin" />
      <p className="text-xs font-medium text-[#6F7880]">{label}</p>
    </div>
  )
}
