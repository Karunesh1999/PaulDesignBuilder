import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, ChevronDown, ArrowRight } from 'lucide-react'
import { PageLayout } from '../components/common/PageLayout'
import { HeroSection } from '../components/home/HeroSection'
import { FeaturedServices } from '../components/home/FeaturedServices'
import { WhyChooseUs } from '../components/home/WhyChooseUs'
import { FeaturedProjects } from '../components/home/FeaturedProjects'
import { ProcessSection } from '../components/home/ProcessSection'
import { TestimonialsPreview } from '../components/home/TestimonialsPreview'
import { SectionHeading } from '../components/common/SectionHeading'
import { PrimaryButton } from '../components/common/PrimaryButton'
import { COMPANY_INFO } from '../data/company'
import { FAQS } from '../data/faqs'

export const HomePage: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id)
  const previewFaqs = FAQS.slice(0, 3)

  return (
    <PageLayout noPadding>
      <HeroSection />

      <div className="px-4 py-6 space-y-8">
        <FeaturedServices />

        <WhyChooseUs />

        <FeaturedProjects />

        <ProcessSection />

        {/* About Company Preview */}
        <section className="rounded-2xl bg-white border border-[#D9DAD5] p-5 space-y-3">
          <SectionHeading
            eyebrow="Family-Owned Since the 1970s"
            title="About Paul Design Builders"
            actionLabel="Our Story"
            actionTo="/about"
          />
          <p className="text-xs sm:text-sm text-[#6F7880] leading-relaxed">
            Rooted in a multi-generational family tradition dating back to the 1950s, Paul Design
            Builders brings over 30 years of company expertise and 50+ years of combined family
            craft to custom home building, room additions, and renovations across Chicagoland.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <Link
              to="/team"
              className="rounded-xl bg-[#F6F5F0] border border-[#D9DAD5] px-3.5 py-2 text-xs font-semibold text-[#172431] hover:border-[#C6A15B]"
            >
              Meet Our Team
            </Link>
            <Link
              to="/real-estate"
              className="rounded-xl bg-[#F6F5F0] border border-[#D9DAD5] px-3.5 py-2 text-xs font-semibold text-[#172431] hover:border-[#C6A15B]"
            >
              Real Estate Services
            </Link>
          </div>
        </section>

        <TestimonialsPreview />

        {/* FAQs Preview */}
        <section className="space-y-4">
          <SectionHeading
            eyebrow="Common Questions"
            title="FAQs"
            actionLabel="All FAQs"
            actionTo="/faqs"
          />
          <div className="space-y-2.5">
            {previewFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl bg-white border border-[#D9DAD5] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-[#172431]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#C6A15B] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 text-xs text-[#6F7880] leading-relaxed border-t border-[#EAEDEB] pt-2.5">
                      {faq.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        {/* Contact & Service Area Card */}
        <section className="rounded-2xl bg-[#172431] text-white p-5 space-y-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D8BB83]">
              Chicagoland &amp; Surrounding Suburbs
            </p>
            <h2 className="font-serif-heading text-xl font-semibold mt-0.5">
              Start Your Project Today
            </h2>
            <p className="text-xs text-white/75 mt-1">{COMPANY_INFO.fullAddress}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <a
              href={COMPANY_INFO.phoneHref}
              className="flex items-center gap-2 rounded-xl bg-white/10 px-3.5 py-2.5 hover:bg-white/15 transition"
            >
              <Phone className="w-4 h-4 text-[#C6A15B] shrink-0" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
            <a
              href={COMPANY_INFO.emailHref}
              className="flex items-center gap-2 rounded-xl bg-white/10 px-3.5 py-2.5 hover:bg-white/15 transition truncate"
            >
              <Mail className="w-4 h-4 text-[#C6A15B] shrink-0" />
              <span className="truncate">{COMPANY_INFO.email}</span>
            </a>
            <a
              href={COMPANY_INFO.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl bg-white/10 px-3.5 py-2.5 hover:bg-white/15 transition"
            >
              <MapPin className="w-4 h-4 text-[#C6A15B] shrink-0" />
              <span>Get Directions</span>
            </a>
          </div>

          <PrimaryButton to="/consultation" variant="gold" fullWidth>
            Request Free Consultation
            <ArrowRight className="w-4 h-4" />
          </PrimaryButton>
        </section>
      </div>
    </PageLayout>
  )
}
