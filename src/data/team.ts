import type { TeamMember } from '../types'
import { APP_IMAGES } from './images'

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'paul-jr',
    name: 'Paul A. Paul, Jr.',
    designation: 'Owner, Home Builder, Chief Supervisor of All Construction Projects',
    description:
      'Leads all residential construction operations across Chicagoland, overseeing field craftsmanship, structural quality, and on-site project supervision.',
    initials: 'PJ',
    image: APP_IMAGES.teamPaulJr,
    focusAreas: ['Custom Home Building', 'Chief Site Supervision', 'Quality Control'],
  },
  {
    id: 'paul-iii',
    name: 'Paul A. Paul, III',
    designation: 'Head of Architectural Design, Draftsman and Construction Designer',
    description:
      'Directs in-house architectural drafting, conceptual floor plans, structural elevations, and proper construction services supervision.',
    initials: 'P3',
    image: APP_IMAGES.teamPaulIii,
    focusAreas: ['Architectural Drafting', 'Floor Plans & Elevations', 'Design Supervision'],
  },
  {
    id: 'lucy-paul',
    name: 'Lucy Paul',
    designation: 'Realtor, Home Staging Consultant, Customer Liaison',
    description:
      'Supports clients with real estate buying and selling guidance, home staging, and product selection coordination throughout the build.',
    initials: 'LP',
    image: APP_IMAGES.teamLucy,
    focusAreas: ['Real Estate Support', 'Home Staging', 'Client Product Selections'],
  },
  {
    id: 'jimmy-paul',
    name: 'Jimmy Paul',
    designation: 'Web Designer, Advertising and Social Media Director',
    description:
      'Manages digital presence, client communications, advertising, and serves as creator of Step Protect Plus.',
    initials: 'JP',
    image: APP_IMAGES.teamJimmy,
    focusAreas: ['Digital Communications', 'Brand Marketing', 'Step Protect Plus'],
  },
  {
    id: 'olivia-paul',
    name: 'Olivia Paul',
    designation: 'Interior Designer, Residential and Commercial Consultant',
    description:
      'Guides interior finish palettes, spatial styling, cabinetry, fixtures, and cohesive residential and commercial design consulting.',
    initials: 'OP',
    image: APP_IMAGES.teamOlivia,
    focusAreas: ['Interior Design', 'Finish Selection', 'Residential & Commercial'],
  },
]
