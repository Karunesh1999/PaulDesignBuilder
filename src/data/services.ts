import type { Service } from '../types'
import { APP_IMAGES } from './images'

export const SERVICES: Service[] = [
  {
    id: 'custom-homes',
    slug: 'custom-homes',
    title: 'Custom Built Homes',
    shortDescription:
      'Tailored luxury new construction built from scratch, modified stock plans, or your own blueprints.',
    fullDescription:
      'Paul Design Builders designs and builds quality new custom homes across Chicagoland with personalized floor plans, modern architectural features, and energy-efficient construction.',
    category: 'Custom Homes',
    route: '/services/custom-homes',
    image: APP_IMAGES.customHomeExterior,
    highlights: [
      'Personalized floor plans & layouts',
      'Build from scratch or existing blueprints',
      'Energy-efficient building envelope',
      'Smart-home ready infrastructure',
    ],
  },
  {
    id: 'architectural',
    slug: 'architectural',
    title: 'Architectural Services',
    shortDescription:
      'In-house conceptual design, detailed floor plans, elevations, and structural building blueprints.',
    fullDescription:
      'Our in-house architectural design team guides your project from initial spatial concepts and 3D visualizations to permit-ready blueprints and structural elevations.',
    category: 'Architecture',
    route: '/services/architectural',
    image: APP_IMAGES.architecturalBlueprints,
    highlights: [
      'Conceptual spatial planning',
      'Detailed floor plans & elevations',
      'Permit-ready architectural blueprints',
      'Energy-efficient site orientation',
    ],
  },
  {
    id: 'renovations',
    slug: 'renovations',
    title: 'Home Renovations & Additions',
    shortDescription:
      'Interior and exterior renovations, custom room additions, accessible living, siding, and roofing.',
    fullDescription:
      'Transform existing spaces with seamless interior and exterior renovations, custom-designed room additions, attic conversions, and sustainable material upgrades.',
    category: 'Renovations',
    route: '/services/renovations',
    image: APP_IMAGES.homeRenovation,
    highlights: [
      'Custom-designed room additions',
      'Interior & exterior structural updates',
      'Accessible & aging-in-place additions',
      'Sustainable, durable materials',
    ],
  },
  {
    id: 'remodeling',
    slug: 'remodeling',
    title: 'Home Remodeling',
    shortDescription:
      'Complete kitchen and bathroom remodeling, basement finishing, and whole-home transformations.',
    fullDescription:
      'Elevate everyday living with bespoke kitchen remodeling, spa-inspired bathrooms, finished lower levels, and cohesive whole-home interior transformations.',
    category: 'Additions',
    route: '/services/remodeling',
    image: APP_IMAGES.modernKitchen,
    highlights: [
      'Custom kitchen cabinetry & islands',
      'Luxury bathroom remodeling',
      'Basement finishing & recreation suites',
      'Whole-home living space transformations',
    ],
  },
  {
    id: 'consulting',
    slug: 'consulting',
    title: 'Construction Consulting',
    shortDescription:
      'Expert budget planning, project scheduling, material guidance, and construction quality assurance.',
    fullDescription:
      'Navigate complex residential builds with confidence through transparent cost estimating, schedule management, material specification, and on-site quality supervision.',
    category: 'Consulting',
    route: '/services/consulting',
    image: APP_IMAGES.constructionConsulting,
    highlights: [
      'Detailed budget & feasibility planning',
      'Milestone-driven project scheduling',
      'Material & vendor guidance',
      'On-site quality assurance reviews',
    ],
  },
]
