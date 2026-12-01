import React from 'react'
import { PageLayout } from '../components/common/PageLayout'
import { ServiceDetails } from '../components/services/ServiceDetails'
import { APP_IMAGES } from '../data/images'

export const RenovationsPage: React.FC = () => {
  return (
    <PageLayout
      title="Home Renovations"
      subtitle="Interior, Exterior & Additions"
      showBack
      fallbackPath="/services"
    >
      <ServiceDetails
        eyebrow="Renovations & Additions"
        title="Home Renovations"
        heroImage={APP_IMAGES.homeRenovation}
        heroAlt="Residential home renovation project"
        intro="From structural room additions and accessible living extensions to complete interior and exterior upgrades, we revitalize Chicagoland homes while preserving architectural harmony."
        features={[
          {
            title: 'Interior & Exterior Renovations',
            description:
              'Structural reconfigurations, siding, roofing, windows, and outdoor living upgrades.',
          },
          {
            title: 'Kitchen & Bathroom Updates',
            description:
              'Targeted modernization of cabinetry, surfaces, plumbing fixtures, and lighting.',
          },
          {
            title: 'Custom Room Additions',
            description:
              'Seamless family rooms, primary suites, second-story additions, and attic conversions.',
          },
          {
            title: 'Sustainable Materials',
            description:
              'Durable, low-maintenance, and energy-conscious building products.',
          },
        ]}
        secondaryImage={APP_IMAGES.roomAddition}
        secondaryImageAlt="Custom designed room addition"
        processSteps={[
          'On-site inspection of existing framing, foundation, and mechanical capacity.',
          'Design integration so new additions match existing rooflines and finishes.',
          'Clean, supervised construction minimizing disruption to occupied homes.',
        ]}
        ctaLabel="Book Renovation Consultation"
      />
    </PageLayout>
  )
}
