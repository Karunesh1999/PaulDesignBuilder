import React from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { AppImage } from '../common/AppImage'

interface ImageLightboxProps {
  images: string[]
  activeIndex: number | null
  title: string
  onClose: () => void
  onChangeIndex: (index: number) => void
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  images,
  activeIndex,
  title,
  onClose,
  onChangeIndex,
}) => {
  if (activeIndex === null || !images[activeIndex]) return null

  const handlePrev = () => {
    onChangeIndex((activeIndex - 1 + images.length) % images.length)
  }

  const handleNext = () => {
    onChangeIndex((activeIndex + 1) % images.length)
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-[#101B25]/95 flex flex-col items-center justify-between p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="w-full flex items-center justify-between text-white">
        <span className="text-xs font-medium text-white/80">
          {activeIndex + 1} / {images.length} · {title}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="relative w-full max-w-2xl flex-1 flex items-center justify-center my-3">
        <AppImage
          src={images[activeIndex]}
          alt={`${title} view ${activeIndex + 1}`}
          eager
          className="max-h-[70vh] w-full rounded-xl object-contain"
        />

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-2 w-9 h-9 rounded-full bg-[#172431]/80 text-white border border-white/20 flex items-center justify-center hover:bg-[#172431]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-2 w-9 h-9 rounded-full bg-[#172431]/80 text-white border border-white/20 flex items-center justify-center hover:bg-[#172431]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      <div className="text-[11px] text-white/60">Tap close or use arrows to browse</div>
    </div>
  )
}
