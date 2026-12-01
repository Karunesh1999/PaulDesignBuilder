import React from 'react'
import { PageLayout } from '../components/common/PageLayout'
import { ServiceDetails } from '../components/services/ServiceDetails'
import { APP_IMAGES } from '../data/images'

export const ArchitecturalServicesPage: React.FC = () => {
  return (
    <PageLayout
      title="Architectural Services"
      subtitle="In-House Design & Drafting"
      showBack
      fallbackPath="/services"
    >
      <ServiceDetails
        eyebrow="Architecture & Planning"
        title="Architectural Services"
        heroImage={APP_IMAGES.architecturalBlueprints}
        heroAlt="Architectural blueprints and drafting tools"
        intro="Led by Paul A. Paul, III, our in-house architectural design team transforms ideas into build-ready plans. Whether designing a custom residence from the ground up or modifying existing blueprints, we align aesthetics, structural integrity, and budget."
        features={[
          {
            title: 'Conceptual Design',
            description:
              'Collaborative spatial programming, massing studies, and lifestyle-driven layouts.',
          },
          {
            title: 'Detailed Floor Plans',
            description:
              'Dimensioned architectural floor plans with clear traffic flow and storage.',
          },
          {
            title: 'Elevations & Structural Drawings',
            description:
              'Exterior facade elevations, roof profiles, and permit-ready construction sets.',
          },
          {
            title: 'Energy-Efficient Solutions',
            description:
              'Passive daylighting, high-R envelope detailing, and smart mechanical routing.',
          },
        ]}
        processSteps={[
          'Initial site & zoning review with your goals and lot dimensions.',
          'Conceptual floor plan sketches and 3D massing refinement.',
          'Detailed architectural elevations and structural engineering coordination.',
          'Final permit-ready blueprint package prepared for Chicagoland municipalities.',
        ]}
        ctaLabel="Schedule Design Consultation"
      />
    </PageLayout>
  )
}
