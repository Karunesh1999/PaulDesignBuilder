import React from 'react'
import { PageLayout } from '../components/common/PageLayout'
import { ServiceDetails } from '../components/services/ServiceDetails'
import { APP_IMAGES } from '../data/images'

export const CustomHomesPage: React.FC = () => {
  return (
    <PageLayout
      title="Custom Built Homes"
      subtitle="New Construction"
      showBack
      fallbackPath="/services"
    >
      <ServiceDetails
        eyebrow="Ground-Up Residential"
        title="Custom Built Homes"
        heroImage={APP_IMAGES.customHomeExterior}
        heroAlt="Custom built luxury residence exterior"
        intro="Paul Design Builders specializes in custom-designed new homes built to fit your family and lot. We can design a residence from scratch, tailor stock architectural plans, or build directly from blueprints you already own."
        features={[
          {
            title: 'Personalized Floor Plans',
            description:
              'Layouts crafted around daily living, natural light, and multi-generational needs.',
          },
          {
            title: 'Modern Architectural Features',
            description:
              'Custom millwork, vaulted ceilings, chef kitchens, and cohesive exterior facades.',
          },
          {
            title: 'Energy Efficiency',
            description:
              'High-efficiency HVAC, insulated envelopes, and Low-E architectural windows.',
          },
          {
            title: 'Smart Home Possibilities',
            description:
              'Structured wiring, automated climate zones, lighting control, and security prep.',
          },
        ]}
        secondaryImage={APP_IMAGES.heroCustomHome}
        secondaryImageAlt="Featured custom home showcase"
        processSteps={[
          'Lot evaluation, land acquisition support if needed, and project budgeting.',
          'In-house architectural drafting and interior finish selections.',
          'Municipal permitting, site preparation, and supervised construction.',
          'Final quality walkthrough and custom home handover.',
        ]}
        ctaLabel="Start Your Custom Home Project"
      />
    </PageLayout>
  )
}
