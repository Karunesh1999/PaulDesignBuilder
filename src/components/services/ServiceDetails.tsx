import React from 'react'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { AppImage } from '../common/AppImage'
import { PrimaryButton } from '../common/PrimaryButton'

export interface ServiceFeatureBlock {
  title: string
  description: string
}

interface ServiceDetailsProps {
  eyebrow: string
  title: string
  heroImage: string
  heroAlt: string
  intro: string
  features: ServiceFeatureBlock[]
  processSteps: string[]
  ctaLabel: string
  ctaTo?: string
  secondaryImage?: string
  secondaryImageAlt?: string
}

export const ServiceDetails: React.FC<ServiceDetailsProps> = ({
  eyebrow,
  title,
  heroImage,
  heroAlt,
  intro,
  features,
  processSteps,
  ctaLabel,
  ctaTo = '/consultation',
  secondaryImage,
  secondaryImageAlt,
}) => {
  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="relative rounded-2xl overflow-hidden bg-[#172431] min-h-[220px] flex items-end">
        <AppImage src={heroImage} alt={heroAlt} eager className="absolute inset-0 w-full h-full" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,27,37,0.2) 0%, rgba(16,27,37,0.88) 100%)',
          }}
        />
        <div className="relative z-10 p-5 text-white">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D8BB83]">
            {eyebrow}
          </p>
          <h2 className="font-serif-heading text-2xl font-semibold mt-1">{title}</h2>
        </div>
      </div>

      {/* Introduction */}
      <section className="rounded-2xl bg-white border border-[#D9DAD5] p-5">
        <p className="text-sm text-[#20252A] leading-relaxed">{intro}</p>
      </section>

      {/* Core Capabilities */}
      <section className="space-y-3">
        <h3 className="font-serif-heading text-lg font-semibold text-[#172431]">
          What&apos;s Included
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {features.map((feat) => (
            <div
              key={feat.title}
              className="rounded-2xl bg-white border border-[#D9DAD5] p-4 flex items-start gap-3"
            >
              <CheckCircle2 className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-[#172431]">{feat.title}</h4>
                <p className="text-xs text-[#6F7880] mt-1 leading-relaxed">{feat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {secondaryImage && (
        <div className="rounded-2xl overflow-hidden border border-[#D9DAD5] aspect-[16/9] bg-[#EAEDEB]">
          <AppImage
            src={secondaryImage}
            alt={secondaryImageAlt || title}
            className="w-full h-full"
          />
        </div>
      )}

      {/* Workflow / Process */}
      <section className="rounded-2xl bg-[#172431] text-white p-5 space-y-3">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D8BB83]">
          Execution &amp; Quality
        </p>
        <h3 className="font-serif-heading text-lg font-semibold">Our Approach</h3>
        <ol className="space-y-2.5">
          {processSteps.map((step, index) => (
            <li key={step} className="flex items-start gap-3 text-xs sm:text-sm text-white/90">
              <span className="w-6 h-6 rounded-full bg-[#C6A15B] text-[#101B25] font-bold text-xs flex items-center justify-center shrink-0">
                {index + 1}
              </span>
              <span className="pt-0.5 leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <PrimaryButton to={ctaTo} variant="gold" fullWidth>
        {ctaLabel}
        <ArrowRight className="w-4 h-4" />
      </PrimaryButton>
    </div>
  )
}
