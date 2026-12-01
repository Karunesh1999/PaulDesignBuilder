import React from 'react'
import {
  Award,
  Hammer,
  Leaf,
  Compass,
  Zap,
  Handshake,
  Users,
  ClipboardCheck,
} from 'lucide-react'
import { PageLayout } from '../components/common/PageLayout'
import { PrimaryButton } from '../components/common/PrimaryButton'

const REASONS = [
  {
    icon: Award,
    title: 'Experience & Expertise',
    description:
      'Over 30 years of company building experience and 50+ years of combined family heritage.',
  },
  {
    icon: Hammer,
    title: 'Quality Craftsmanship',
    description:
      'Direct field supervision by owner Paul A. Paul, Jr. ensuring structural precision.',
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly Practices',
    description:
      'Responsible material selection and sustainable construction methods.',
  },
  {
    icon: Compass,
    title: 'Customizable Designs',
    description:
      'In-house drafting to create bespoke plans or adapt blueprints you already own.',
  },
  {
    icon: Zap,
    title: 'Energy Efficiency',
    description:
      'High-efficiency insulation, Low-E windows, and modern mechanical systems.',
  },
  {
    icon: Handshake,
    title: 'Trusted Vendor Partnerships',
    description:
      'Long-standing relationships with reliable Chicagoland trades and suppliers.',
  },
  {
    icon: Users,
    title: 'Customer-Focused Approach',
    description:
      'Dedicated client liaison support for selections, timelines, and communication.',
  },
  {
    icon: ClipboardCheck,
    title: 'Professional Planning',
    description:
      'Clear budgeting, permitting coordination, and milestone-driven scheduling.',
  },
]

export const WhyChooseUsPage: React.FC = () => {
  return (
    <PageLayout title="Why Choose Us" subtitle="Our Core Standards" showBack>
      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {REASONS.map((reason) => {
            const Icon = reason.icon
            return (
              <article
                key={reason.title}
                className="rounded-2xl bg-white border border-[#D9DAD5] p-4 flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-xl bg-[#172431] text-[#D8BB83] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif-heading text-base font-semibold text-[#172431]">
                    {reason.title}
                  </h2>
                  <p className="text-xs text-[#6F7880] mt-1 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </article>
            )
          })}
        </div>

        <PrimaryButton to="/consultation" variant="gold" fullWidth>
          Schedule a Free Consultation
        </PrimaryButton>
      </div>
    </PageLayout>
  )
}
