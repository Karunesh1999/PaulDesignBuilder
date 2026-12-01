import React from 'react'
import { CheckCircle2, MapPin, ArrowRight } from 'lucide-react'
import { PageLayout } from '../components/common/PageLayout'
import { AppImage } from '../components/common/AppImage'
import { PrimaryButton } from '../components/common/PrimaryButton'
import { APP_IMAGES } from '../data/images'
import { COMPANY_INFO } from '../data/company'

const CORE_PILLARS = [
  'Custom Home Building from concept to completion',
  'Custom-Designed Room Additions & accessible living extensions',
  'Interior & Exterior Renovations (kitchens, baths, siding, roofing)',
  'In-house Architectural Design, drafting & elevations',
  'Commitment to structural quality & energy efficiency',
]

export const AboutPage: React.FC = () => {
  return (
    <PageLayout title="About Us" subtitle="Our Family Heritage" showBack>
      <div className="space-y-6">
        {/* Hero */}
        <div className="relative rounded-2xl overflow-hidden bg-[#172431] min-h-[210px] flex items-end">
          <AppImage
            src={APP_IMAGES.customHomeExterior}
            alt="Paul Design Builders custom residence"
            eager
            className="absolute inset-0 w-full h-full"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(16,27,37,0.2) 0%, rgba(16,27,37,0.9) 100%)',
            }}
          />
          <div className="relative z-10 p-5 text-white">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D8BB83]">
              {COMPANY_INFO.experienceYears} Years of Expertise
            </p>
            <h2 className="font-serif-heading text-2xl font-semibold mt-0.5">
              {COMPANY_INFO.name}
            </h2>
          </div>
        </div>

        {/* Company Story */}
        <section className="rounded-2xl bg-white border border-[#D9DAD5] p-5 space-y-3">
          <h3 className="font-serif-heading text-lg font-semibold text-[#172431]">
            History &amp; Heritage
          </h3>
          <p className="text-xs sm:text-sm text-[#20252A] leading-relaxed">
            Rooted in a family building tradition that began in the 1950s with masonry and
            tuck-pointing, Paul Design Builders was established in the 1970s and has evolved from
            exterior renovations into full-service interior remodeling, custom room additions, and
            ground-up luxury custom home construction.
          </p>
          <p className="text-xs sm:text-sm text-[#6F7880] leading-relaxed">
            With over {COMPANY_INFO.experienceYears} years of company expertise and more than{' '}
            {COMPANY_INFO.combinedFamilyYears} years of combined family knowledge, we bring design,
            drafting, construction supervision, and real estate guidance together under one roof.
          </p>
        </section>

        {/* Capabilities */}
        <section className="rounded-2xl bg-white border border-[#D9DAD5] p-5 space-y-3">
          <h3 className="font-serif-heading text-lg font-semibold text-[#172431]">
            What We Deliver
          </h3>
          <ul className="space-y-2.5">
            {CORE_PILLARS.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#20252A]">
                <CheckCircle2 className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Service Area */}
        <section className="rounded-2xl bg-[#172431] text-white p-5 space-y-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D8BB83]">
            Service Area
          </p>
          <p className="text-sm font-medium flex items-start gap-2">
            <MapPin className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
            <span>{COMPANY_INFO.serviceArea}</span>
          </p>
          <p className="text-xs text-white/75">{COMPANY_INFO.fullAddress}</p>
        </section>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <PrimaryButton to="/team" variant="navy" fullWidth>
            Meet Our Team
          </PrimaryButton>
          <PrimaryButton to="/consultation" variant="gold" fullWidth>
            Book Consultation
            <ArrowRight className="w-4 h-4" />
          </PrimaryButton>
        </div>
      </div>
    </PageLayout>
  )
}
