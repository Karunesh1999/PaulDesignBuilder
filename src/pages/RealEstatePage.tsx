import React from 'react'
import { Home, Key, Map, TrendingUp, BarChart3, ArrowRight } from 'lucide-react'
import { PageLayout } from '../components/common/PageLayout'
import { AppImage } from '../components/common/AppImage'
import { PrimaryButton } from '../components/common/PrimaryButton'
import { APP_IMAGES } from '../data/images'

const REAL_ESTATE_SERVICES = [
  {
    icon: Home,
    title: 'Home Buying Assistance',
    description:
      'Guidance evaluating existing properties, structural potential, and renovation feasibility before purchase.',
  },
  {
    icon: Key,
    title: 'Home Selling Support',
    description:
      'Strategic pre-listing updates, professional home staging consultation, and market positioning.',
  },
  {
    icon: Map,
    title: 'Land Acquisition',
    description:
      'Site evaluation, zoning checks, and lot acquisition support for ground-up custom home builds.',
  },
  {
    icon: TrendingUp,
    title: 'Property Investment Consulting',
    description:
      'Feasibility and construction scope advisory for residential fix-and-flip and rental investments.',
  },
  {
    icon: BarChart3,
    title: 'Market Analysis & Valuation',
    description:
      'Neighborhood comparable analysis and after-renovation value insights across Chicagoland.',
  },
]

export const RealEstatePage: React.FC = () => {
  return (
    <PageLayout title="Real Estate Services" subtitle="Buy, Sell, Invest & Build" showBack>
      <div className="space-y-6">
        <div className="relative rounded-2xl overflow-hidden bg-[#172431] min-h-[200px] flex items-end">
          <AppImage
            src={APP_IMAGES.realEstateHome}
            alt="Chicagoland residential real estate services"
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
              Integrated Real Estate &amp; Construction
            </p>
            <h2 className="font-serif-heading text-2xl font-semibold mt-0.5">
              Real Estate Services
            </h2>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-[#6F7880] leading-relaxed">
          Beyond custom construction, Paul Design Builders offers dedicated real estate services
          led by licensed Realtor and Home Staging Consultant Lucy Paul—helping clients buy, sell,
          stage, and acquire buildable land with construction-informed insight.
        </p>

        <div className="space-y-3">
          {REAL_ESTATE_SERVICES.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-white border border-[#D9DAD5] p-4 flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-xl bg-[#172431] text-[#D8BB83] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif-heading text-base font-semibold text-[#172431]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#6F7880] mt-1 leading-relaxed">{item.description}</p>
                </div>
              </div>
            )
          })}
        </div>

        <PrimaryButton to="/consultation" variant="gold" fullWidth>
          Request Real Estate Consultation
          <ArrowRight className="w-4 h-4" />
        </PrimaryButton>
      </div>
    </PageLayout>
  )
}
