import type { NavigationItem } from '../types'

export const BOTTOM_NAV_ITEMS: NavigationItem[] = [
  {
    label: 'Home',
    path: '/',
    iconName: 'home',
  },
  {
    label: 'Services',
    path: '/services',
    iconName: 'services',
  },
  {
    label: 'Portfolio',
    path: '/portfolio',
    iconName: 'portfolio',
  },
  {
    label: 'Consult',
    path: '/consultation',
    iconName: 'consult',
  },
]

export interface MenuLinkItem {
  label: string
  path: string
  description?: string
}

export const DRAWER_MENU_SECTIONS: { title: string; links: MenuLinkItem[] }[] = [
  {
    title: 'Core Services',
    links: [
      { label: 'All Services', path: '/services' },
      { label: 'Custom Built Homes', path: '/services/custom-homes' },
      { label: 'Architectural Services', path: '/services/architectural' },
      { label: 'Home Renovations', path: '/services/renovations' },
      { label: 'Home Remodeling', path: '/services/remodeling' },
      { label: 'Construction Consulting', path: '/services/consulting' },
      { label: 'Real Estate Services', path: '/real-estate' },
    ],
  },
  {
    title: 'Portfolio & Showcases',
    links: [
      { label: 'Project Portfolio', path: '/portfolio' },
      { label: '3D Project Showcase', path: '/portfolio/3d-projects' },
      { label: 'Before & After', path: '/portfolio/transformations' },
      { label: 'Project Videos', path: '/portfolio/videos' },
    ],
  },
  {
    title: 'Company & Support',
    links: [
      { label: 'About Us', path: '/about' },
      { label: 'Our Team', path: '/team' },
      { label: 'Our Process', path: '/our-process' },
      { label: 'Why Choose Us', path: '/why-choose-us' },
      { label: 'Testimonials', path: '/testimonials' },
      { label: 'FAQs', path: '/faqs' },
      { label: 'Contact Us', path: '/contact' },
      { label: 'Request Consultation', path: '/consultation' },
    ],
  },
]
