import React, { useState, useRef } from 'react'
import { MoveHorizontal } from 'lucide-react'
import { AppImage } from '../common/AppImage'

interface BeforeAfterSliderProps {
  beforeImage: string
  afterImage: string
  beforeLabel?: string
  afterLabel?: string
  alt: string
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeImage,
  afterImage,
  beforeLabel = 'Before',
  afterLabel = 'After',
  alt,
}) => {
  const [position, setPosition] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)

  const updatePosition = (clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const raw = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, raw)))
  }

  return (
    <div className="space-y-2">
      <div
        ref={containerRef}
        onPointerMove={(e) => {
          if (e.buttons === 1) updatePosition(e.clientX)
        }}
        onClick={(e) => updatePosition(e.clientX)}
        className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#D9DAD5] bg-[#172431] select-none touch-pan-y cursor-ew-resize"
      >
        {/* After Image (Full Background) */}
        <AppImage src={afterImage} alt={`${alt} - ${afterLabel}`} className="w-full h-full" />

        {/* Before Image (Clipped Overlay) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <AppImage src={beforeImage} alt={`${alt} - ${beforeLabel}`} className="w-full h-full" />
        </div>

        {/* Labels */}
        <span className="absolute top-3 left-3 rounded-full bg-[#101B25]/85 text-white text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 pointer-events-none">
          {beforeLabel}
        </span>
        <span className="absolute top-3 right-3 rounded-full bg-[#C6A15B] text-[#101B25] text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 pointer-events-none">
          {afterLabel}
        </span>

        {/* Divider Line & Handle */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#172431] border-2 border-[#C6A15B] text-white flex items-center justify-center shadow-lg">
            <MoveHorizontal className="w-4 h-4 text-[#D8BB83]" />
          </div>
        </div>
      </div>

      {/* Accessible Range Slider */}
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(position)}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label={`Compare ${beforeLabel} and ${afterLabel} for ${alt}`}
        className="w-full accent-[#C6A15B] cursor-pointer"
      />
    </div>
  )
}
