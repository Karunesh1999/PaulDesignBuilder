import React from 'react'
import { PageLayout } from '../components/common/PageLayout'
import { ServiceDetails } from '../components/services/ServiceDetails'
import { APP_IMAGES } from '../data/images'

export const RemodelingPage: React.FC = () => {
  return (
    <PageLayout
      title="Home Remodeling"
      subtitle="Kitchens, Baths & Basements"
      showBack
      fallbackPath="/services"
    >
      <ServiceDetails
        eyebrow="Interior Transformations"
        title="Home Remodeling"
        heroImage={APP_IMAGES.modernKitchen}
        heroAlt="Modern remodeled kitchen"
        intro="Elevate the comfort and value of your home with tailored kitchen remodeling, spa-inspired bathrooms, finished basements, and cohesive whole-home living space transformations."
        features={[
          {
            title: 'Kitchen Remodeling',
            description:
              'Custom cabinetry, functional islands, stone countertops, and architectural lighting.',
          },
          {
            title: 'Bathroom Remodeling',
            description:
              'Walk-in tile showers, custom vanities, heated flooring, and refined fixtures.',
          },
          {
            title: 'Basement Finishing',
            description:
              'Entertainment lounges, guest suites, wet bars, and moisture-protected framing.',
          },
          {
            title: 'Whole-Home Remodeling',
            description:
              'Coordinated flooring, trim carpentry, open-concept walls, and interior styling.',
          },
        ]}
        secondaryImage={APP_IMAGES.finishedBasement}
        secondaryImageAlt="Finished basement living space"
        processSteps={[
          'In-home measurement and lifestyle goal consultation.',
          'Finish selection guidance with our interior design consultant.',
          'Dedicated trade execution and final quality walkthrough.',
        ]}
        ctaLabel="Request Remodeling Consultation"
      />
    </PageLayout>
  )
}
