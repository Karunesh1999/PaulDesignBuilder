interface FilterChipsProps<T extends string> {
  options: readonly T[]
  selected: T
  onSelect: (option: T) => void
  className?: string
}

export function FilterChips<T extends string>({
  options,
  selected,
  onSelect,
  className = '',
}: FilterChipsProps<T>) {
  return (
    <div className={`flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 ${className}`}>
      {options.map((option) => {
        const isActive = option === selected
        return (
          <button
            key={option}
            type="button"
            onClick={() => onSelect(option)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors border ${
              isActive
                ? 'bg-[#172431] text-[#D8BB83] border-[#172431]'
                : 'bg-white text-[#20252A] border-[#D9DAD5] hover:border-[#C6A15B]'
            }`}
          >
            {option}
          </button>
        )
      })}
    </div>
  )
}
