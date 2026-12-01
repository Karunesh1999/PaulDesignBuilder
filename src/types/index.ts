export type ServiceCategory =
  | 'All Services'
  | 'Custom Homes'
  | 'Additions'
  | 'Renovations'
  | 'Architecture'
  | 'Consulting'

export interface Service {
  id: string
  slug: string
  title: string
  shortDescription: string
  fullDescription: string
  category: Exclude<ServiceCategory, 'All Services'>
  route: string
  image: string
  highlights: string[]
}

export type ProjectCategory =
  | 'All'
  | 'Custom Homes'
  | 'Renovations'
  | 'Additions'
  | 'Kitchens'
  | 'Bathrooms'
  | 'Basements'

export interface Project {
  id: string
  slug: string
  title: string
  location: string
  category: Exclude<ProjectCategory, 'All'>
  image: string
  gallery: string[]
  beforeImage?: string
  afterImage?: string
  overview: string
  scope: string[]
  yearLabel: string
  isFeatured?: boolean
}

export interface ThreeDProject {
  id: string
  title: string
  location: string
  category: string
  thumbnail: string
  renderView: string
  description: string
  specs: string[]
}

export interface TransformationPair {
  id: string
  title: string
  location: string
  category: string
  beforeImage: string
  afterImage: string
  summary: string
}

export interface ProjectVideo {
  id: string
  title: string
  category: string
  location: string
  thumbnail: string
  duration: string
  description: string
  embedUrl?: string
}

export interface TeamMember {
  id: string
  name: string
  designation: string
  description: string
  initials: string
  image?: string
  focusAreas: string[]
}

export interface Testimonial {
  id: string
  clientName: string
  location: string
  source: string
  quote: string
  projectType: string
  verifiedRating?: number
  image?: string
}

export interface FAQ {
  id: string
  question: string
  answer: string
  category: 'General' | 'Design & Planning' | 'Construction' | 'Renovations'
}

export interface NavigationItem {
  label: string
  path: string
  iconName: 'home' | 'services' | 'portfolio' | 'consult'
}

export interface ProcessStep {
  stepNumber: number
  title: string
  subtitle: string
  description: string
  deliverables: string[]
  image: string
}
