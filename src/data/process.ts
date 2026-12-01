import type { ProcessStep } from '../types'
import { APP_IMAGES } from './images'

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: 1,
    title: 'Consultation',
    subtitle: 'Discovery, Site Review & Goals',
    description:
      'We meet to discuss your vision, property conditions, target timeline, and investment range, providing a free initial project estimate.',
    deliverables: ['Needs & lifestyle assessment', 'Site / lot evaluation', 'Preliminary budget discussion'],
    image: APP_IMAGES.constructionConsulting,
  },
  {
    stepNumber: 2,
    title: 'Design',
    subtitle: 'Architectural Plans & Selections',
    description:
      'Our in-house architectural designer develops conceptual floor plans, 3D visualizations, structural elevations, and finish specifications.',
    deliverables: ['Conceptual floor plans', 'Elevations & structural blueprints', 'Interior material selections'],
    image: APP_IMAGES.architecturalBlueprints,
  },
  {
    stepNumber: 3,
    title: 'Approval',
    subtitle: 'Permits, Engineering & Scheduling',
    description:
      'We finalize construction drawings, coordinate municipal building permits across Chicagoland, and lock in a transparent milestone schedule.',
    deliverables: ['Permit-ready drawings', 'Municipal permit coordination', 'Confirmed construction timeline'],
    image: APP_IMAGES.render3dHome,
  },
  {
    stepNumber: 4,
    title: 'Construction',
    subtitle: 'Dedicated Craftsmanship & Supervision',
    description:
      'Paul A. Paul, Jr. and our trusted trades execute every phase—from foundation and framing to mechanicals and custom millwork.',
    deliverables: ['Chief supervisor site oversight', 'Quality & code inspections', 'Regular client progress updates'],
    image: APP_IMAGES.homeRenovation,
  },
  {
    stepNumber: 5,
    title: 'Completion',
    subtitle: 'Final Walkthrough & Handover',
    description:
      'We conduct a thorough quality walkthrough together, review system operations, and hand over your finished home or renovation.',
    deliverables: ['Detailed final walkthrough', 'Systems orientation', 'Ongoing client support'],
    image: APP_IMAGES.heroCustomHome,
  },
]
