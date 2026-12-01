import React, { useState } from 'react'
import { MapPin, Expand } from 'lucide-react'
import { PageLayout } from '../components/common/PageLayout'
import { BeforeAfterSlider } from '../components/portfolio/BeforeAfterSlider'
import { ImageLightbox } from '../components/portfolio/ImageLightbox'
import { PrimaryButton } from '../components/common/PrimaryButton'
import { TRANSFORMATION_PAIRS } from '../data/projects'

export const BeforeAfterPage: React.FC = () => {
  const [viewerImages, setViewerImages] = useState<string[]>([])
  const [viewerTitle, setViewerTitle] = useState('')
  const [viewerIndex, setViewerIndex] = useState<number | null>(null)

  const openViewer = (beforeImg: string, afterImg: string, title: string) => {
    setViewerImages([beforeImg, afterImg])
    setViewerTitle(title)
    setViewerIndex(0)
  }

  return (
    <PageLayout
      title="Before & After"
      subtitle="Residential Transformations"
      showBack
      fallbackPath="/portfolio"
    >
      <div className="space-y-6">
        <p className="text-xs sm:text-sm text-[#6F7880] leading-relaxed">
          Drag the slider handle left or right to compare pre-construction framing and completed
          finishes.
        </p>

        {TRANSFORMATION_PAIRS.map((pair) => (
          <article
            key={pair.id}
            className="rounded-2xl bg-white border border-[#D9DAD5] p-4 space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#C6A15B]">
                  {pair.category}
                </span>
                <h2 className="font-serif-heading text-lg font-semibold text-[#172431]">
                  {pair.title}
                </h2>
                <p className="text-[11px] text-[#6F7880] flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-[#C6A15B]" />
                  {pair.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => openViewer(pair.beforeImage, pair.afterImage, pair.title)}
                aria-label={`Full-screen view for ${pair.title}`}
                className="rounded-xl bg-[#F6F5F0] border border-[#D9DAD5] px-2.5 py-1.5 text-[11px] font-semibold text-[#172431] inline-flex items-center gap-1 hover:border-[#C6A15B]"
              >
                <Expand className="w-3.5 h-3.5 text-[#C6A15B]" />
                Full Screen
              </button>
            </div>

            <BeforeAfterSlider
              beforeImage={pair.beforeImage}
              afterImage={pair.afterImage}
              alt={pair.title}
            />

            <p className="text-xs text-[#6F7880] leading-relaxed">{pair.summary}</p>
          </article>
        ))}

        <PrimaryButton to="/consultation" variant="gold" fullWidth>
          Plan Your Transformation
        </PrimaryButton>
      </div>

      <ImageLightbox
        images={viewerImages}
        activeIndex={viewerIndex}
        title={viewerTitle}
        onClose={() => setViewerIndex(null)}
        onChangeIndex={setViewerIndex}
      />
    </PageLayout>
  )
}
