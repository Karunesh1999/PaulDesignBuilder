import React from 'react'
import { PageLayout } from '../components/common/PageLayout'
import { ServiceDetails } from '../components/services/ServiceDetails'
import { APP_IMAGES } from '../data/images'

export const ConstructionConsultingPage: React.FC = () => {
  return (
    <PageLayout
      title="Construction Consulting"
      subtitle="Planning, Budgeting & Oversight"
      showBack
      fallbackPath="/services"
    >
      <ServiceDetails
        eyebrow="Advisory & Project Controls"
        title="Construction Consulting"
        heroImage={APP_IMAGES.constructionConsulting}
        heroAlt="Construction planning and site supervision"
        intro="Make confident building decisions with over 30 years of Chicagoland residential construction expertise. Our consulting services bring clarity to budgeting, scheduling, material selection, and field quality assurance."
        features={[
          {
            title: 'Budget Planning & Feasibility',
            description:
              'Realistic cost breakdowns, scope alignment, and value-engineering options.',
          },
          {
            title: 'Project Scheduling',
            description:
              'Milestone-driven timelines coordinating trades, inspections, and lead times.',
          },
          {
            title: 'Material Guidance',
            description:
              'Objective advice on structural systems, windows, roofing, and interior finishes.',
          },
          {
            title: 'Quality Assurance',
            description:
              'On-site construction reviews and code compliance checks at critical stages.',
          },
        ]}
        processSteps={[
          'Discovery session to review your existing plans, property, or renovation scope.',
          'Detailed feasibility, budget range, and timeline roadmap.',
          'Ongoing advisory milestones through permitting, bidding, and construction.',
        ]}
        ctaLabel="Request Construction Consulting"
      />
    </PageLayout>
  )
}
