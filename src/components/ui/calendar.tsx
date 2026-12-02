import * as React from 'react'
import { DayPicker } from 'react-day-picker'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '../../lib/utils'

export type CalendarProps = React.ComponentProps<typeof DayPicker>

export function Calendar({ className, classNames, showOutsideDays = true, ...props }: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn('p-1', className)}
      classNames={{
        months: 'flex flex-col gap-3',
        month: 'space-y-3',
        month_caption: 'flex items-center justify-between pt-0.5 px-1',
        caption_label: 'font-serif-heading text-sm font-semibold text-[#172431]',
        nav: 'flex items-center gap-1',
        button_previous:
          'h-7 w-7 rounded-lg border border-[#D9DAD5] bg-white text-[#172431] hover:border-[#C6A15B] flex items-center justify-center transition-colors',
        button_next:
          'h-7 w-7 rounded-lg border border-[#D9DAD5] bg-white text-[#172431] hover:border-[#C6A15B] flex items-center justify-center transition-colors',
        month_grid: 'w-full border-collapse',
        weekdays: 'grid grid-cols-7 mb-1',
        weekday: 'text-[11px] font-medium text-[#6F7880] text-center py-1',
        week: 'grid grid-cols-7 mt-0.5',
        day: 'h-8 w-8 sm:h-9 sm:w-9 text-center text-xs p-0 relative flex items-center justify-center',
        day_button:
          'h-8 w-8 sm:h-9 sm:w-9 rounded-lg font-medium text-[#20252A] hover:bg-[#F6F5F0] hover:text-[#172431] transition-colors flex items-center justify-center cursor-pointer',
        selected:
          '[&>button]:bg-[#172431] [&>button]:text-[#D8BB83] [&>button]:font-semibold [&>button]:hover:bg-[#172431]',
        today: '[&>button]:border [&>button]:border-[#C6A15B] [&>button]:text-[#172431]',
        outside: '[&>button]:text-[#6F7880]/45',
        disabled: '[&>button]:text-[#6F7880]/35 [&>button]:cursor-not-allowed',
        hidden: 'invisible',
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation }) =>
          orientation === 'left' ? (
            <ChevronLeft className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          ),
      }}
      {...props}
    />
  )
}
Calendar.displayName = 'Calendar'
