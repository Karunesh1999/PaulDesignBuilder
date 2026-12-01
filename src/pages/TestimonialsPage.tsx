import React from 'react'
import { Quote, Star } from 'lucide-react'
import { PageLayout } from '../components/common/PageLayout'
import { AppImage } from '../components/common/AppImage'
import { PrimaryButton } from '../components/common/PrimaryButton'
import { TESTIMONIALS } from '../data/testimonials'

export const TestimonialsPage: React.FC = () => {
  return (
    <PageLayout title="Testimonials" subtitle="Client Experiences" showBack>
      <div className="space-y-5">
        <p className="text-xs sm:text-sm text-[#6F7880] leading-relaxed">
          Verified client feedback from Chicagoland homeowners who trusted Paul Design Builders
          with custom builds and renovations.
        </p>

        <div className="space-y-4">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl bg-white border border-[#D9DAD5] overflow-hidden"
            >
              {item.image && (
                <div className="aspect-[16/8] bg-[#EAEDEB]">
                  <AppImage src={item.image} alt={item.projectType} className="w-full h-full" />
                </div>
              )}
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#C6A15B]">
                    {item.projectType}
                  </span>
                  {item.verifiedRating && (
                    <div
                      className="flex items-center gap-0.5 text-[#C6A15B]"
                      aria-label={`${item.verifiedRating} out of 5 stars`}
                    >
                      {Array.from({ length: item.verifiedRating }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-start gap-2.5">
                  <Quote className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-[#20252A] leading-relaxed italic">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-2 border-t border-[#EAEDEB] flex flex-wrap items-center justify-between gap-1 text-xs">
                  <span className="font-semibold text-[#172431]">
                    {item.clientName} · {item.location}
                  </span>
                  <span className="text-[11px] text-[#6F7880]">{item.source}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <PrimaryButton to="/consultation" variant="gold" fullWidth>
          Start Your Own Project
        </PrimaryButton>
      </div>
    </PageLayout>
  )
}
