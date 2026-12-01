import type { Testimonial } from '../types'
import { APP_IMAGES } from './images'

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    clientName: 'John D.',
    location: 'Darien, IL',
    source: 'Birdeye Verified Review',
    quote:
      'After suffering a terrible house fire, Paul Design Builders came into a very stressful time for me and took over to Design and rebuild a beautiful home! They were a tremendous liaison with my insurance company, workers were great and I cannot express my gratitude for turning a tragedy into a new beginning! Paul Design Builders, both Paul and his son Paul Jr, the designer receive my highest recommendation! Thank you again. Forever grateful!',
    projectType: 'Custom Home Rebuild',
    verifiedRating: 5,
    image: APP_IMAGES.heroCustomHome,
  },
  {
    id: 'test-2',
    clientName: 'Chicagoland Homeowner (Placeholder)',
    location: 'Downers Grove, IL',
    source: 'Placeholder — Replace with Official Client Quote',
    quote:
      'Editable placeholder for additional verified client testimonials from Paul Design Builders. Connect official review feed or add verified homeowner quotes here without fabricating reviews.',
    projectType: 'Kitchen & Room Addition',
    image: APP_IMAGES.modernKitchen,
  },
]
