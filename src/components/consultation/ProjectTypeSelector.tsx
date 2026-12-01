import React from 'react'

export const PROJECT_TYPES = [
  'Custom Home',
  'Room Addition',
  'Renovation',
  'Remodeling',
  'Architectural Services',
  'Construction Consulting',
  'Real Estate',
] as const

export type ConsultationProjectType = (typeof PROJECT_TYPES)[number]

interface ProjectTypeSelectorProps {
  value: string
  onChange: (value: ConsultationProjectType) => void
  error?: string
}

export const ProjectTypeSelector: React.FC<ProjectTypeSelectorProps> = ({
  value,
  onChange,
  error,
}) => {
  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-[#172431]">
        Project Type <span className="text-[#C6A15B]">*</span>
      </label>
      <div className="flex flex-wrap gap-2">
        {PROJECT_TYPES.map((type) => {
          const selected = value === type
          return (
            <button
              key={type}
              type="button"
              onClick={() => onChange(type)}
              className={`rounded-xl px-3.5 py-2 text-xs font-medium border transition-colors ${
                selected
                  ? 'bg-[#172431] text-[#D8BB83] border-[#172431]'
                  : 'bg-white text-[#20252A] border-[#D9DAD5] hover:border-[#C6A15B]'
              }`}
            >
              {type}
            </button>
          )
        })}
      </div>
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  )
}
