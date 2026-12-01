import React from 'react'
import { Quote, Star } from 'lucide-react'
import { TESTIMONIALS } from '../../data/testimonials'
import { SectionHeading } from '../common/SectionHeading'

export const TestimonialsPreview: React.FC = () => {
  const verified = TESTIMONIALS[0]

  return (
    <section className="space-y-4">
      <SectionHeading
        eyebrow="Client Stories"
        title="Testimonials"
        actionLabel="Read More"
        actionTo="/testimonials"
      />

      <div className="rounded-2xl bg-white border border-[#D9DAD5] p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="w-8 h-8 rounded-full bg-[#EAEDEB] flex items-center justify-center text-[#C6A15B]">
            <Quote className="w-4 h-4" />
          </div>
          {verified.verifiedRating && (
            <div className="flex items-center gap-0.5 text-[#C6A15B]" aria-label="5 out of 5 stars">
              {Array.from({ length: verified.verifiedRating }).map((_, idx) => (
                <Star key={idx} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
          )}
        </div>

        <p className="text-xs sm:text-sm text-[#20252A] leading-relaxed italic">
          &ldquo;{verified.quote}&rdquo;
        </p>

        <div className="pt-2 border-t border-[#EAEDEB] flex items-center justify-between text-xs">
          <span className="font-semibold text-[#172431]">
            {verified.clientName} · {verified.location}
          </span>
          <span className="text-[11px] text-[#6F7880]">{verified.source}</span>
        </div>
      </div>
    </section>
  )
}
