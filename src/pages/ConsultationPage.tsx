import React from 'react'
import { PageLayout } from '../components/common/PageLayout'
import { ConsultationForm } from '../components/consultation/ConsultationForm'

export const ConsultationPage: React.FC = () => {
  return (
    <PageLayout
      title="Request Consultation"
      subtitle="Let's Discuss Your Next Project"
      showBack
    >
      <div className="space-y-4">
        <div className="rounded-2xl bg-[#172431] text-white p-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D8BB83]">
            Free Initial Estimate
          </p>
          <h2 className="font-serif-heading text-xl font-semibold mt-0.5">
            Let&apos;s Discuss Your Next Project
          </h2>
          <p className="text-xs text-white/75 mt-1 leading-relaxed">
            Share your project type, timeline, and location across Chicagoland. This form runs
            frontend-only validation as a demonstration.
          </p>
        </div>

        <ConsultationForm />
      </div>
    </PageLayout>
  )
}
