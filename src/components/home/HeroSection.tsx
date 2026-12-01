import React from 'react'
import { ArrowRight } from 'lucide-react'
import { AppImage } from '../common/AppImage'
import { PrimaryButton } from '../common/PrimaryButton'
import { APP_IMAGES } from '../../data/images'

export const HeroSection: React.FC = () => {
  return (
    <section className="relative w-full min-h-[340px] sm:min-h-[420px] flex items-end overflow-hidden bg-[#172431]">
      <AppImage
        src={APP_IMAGES.heroCustomHome}
        alt="Custom-built residential home by Paul Design Builders"
        eager
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(16,27,37,0.35) 0%, rgba(23,36,49,0.78) 58%, rgba(16,27,37,0.94) 100%)',
        }}
      />

      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 py-7 sm:py-10">
        <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D8BB83] border border-[#C6A15B]/45 bg-[#101B25]/60 rounded-full px-3 py-1 mb-3">
          CHICAGOLAND&apos;S PREMIER CUSTOM BUILDER
        </span>

        <h1 className="font-serif-heading text-[28px] sm:text-4xl font-semibold text-white leading-[1.15] tracking-tight">
          Custom Homes &amp; Renovations
        </h1>

        <p className="text-sm sm:text-base text-white/85 mt-2 max-w-md leading-relaxed">
          Turning Dream Homes Into Reality. Over 30 years of Chicagoland craftsmanship.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <PrimaryButton to="/consultation" variant="gold">
            Book Consultation
            <ArrowRight className="w-4 h-4" />
          </PrimaryButton>
          <PrimaryButton
            to="/portfolio"
            variant="outline"
            className="bg-white/10 text-white border-white/25 hover:bg-white/20 hover:border-[#C6A15B]"
          >
            View Portfolio
          </PrimaryButton>
        </div>
      </div>
    </section>
  )
}
