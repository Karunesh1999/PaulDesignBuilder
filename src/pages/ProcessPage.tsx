import React from 'react'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { PageLayout } from '../components/common/PageLayout'
import { AppImage } from '../components/common/AppImage'
import { PrimaryButton } from '../components/common/PrimaryButton'
import { PROCESS_STEPS } from '../data/process'

export const ProcessPage: React.FC = () => {
  return (
    <PageLayout title="Our Process" subtitle="5 Steps From Concept to Keys" showBack>
      <div className="space-y-5">
        <p className="text-xs sm:text-sm text-[#6F7880] leading-relaxed">
          Our integrated design-build process keeps architecture, permitting, budgeting, and field
          construction aligned from day one.
        </p>

        <div className="space-y-4">
          {PROCESS_STEPS.map((step) => (
            <article
              key={step.stepNumber}
              className="rounded-2xl bg-white border border-[#D9DAD5] overflow-hidden"
            >
              <div className="aspect-[16/9] bg-[#EAEDEB] relative">
                <AppImage src={step.image} alt={step.title} className="w-full h-full" />
                <div className="absolute top-3 left-3 rounded-full bg-[#172431] text-[#D8BB83] px-3 py-1 text-xs font-bold">
                  Step 0{step.stepNumber}
                </div>
              </div>

              <div className="p-4 space-y-2.5">
                <div>
                  <h2 className="font-serif-heading text-lg font-semibold text-[#172431]">
                    {step.title}
                  </h2>
                  <p className="text-xs font-medium text-[#C6A15B]">{step.subtitle}</p>
                </div>

                <p className="text-xs sm:text-sm text-[#6F7880] leading-relaxed">
                  {step.description}
                </p>

                <ul className="space-y-1.5 pt-1">
                  {step.deliverables.map((del) => (
                    <li key={del} className="flex items-center gap-2 text-xs text-[#20252A]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C6A15B] shrink-0" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <PrimaryButton to="/consultation" variant="gold" fullWidth>
          Start Step 1: Consultation
          <ArrowRight className="w-4 h-4" />
        </PrimaryButton>
      </div>
    </PageLayout>
  )
}
