import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { HomePage } from '../pages/HomePage'
import { ServicesPage } from '../pages/ServicesPage'
import { ArchitecturalServicesPage } from '../pages/ArchitecturalServicesPage'
import { ConstructionConsultingPage } from '../pages/ConstructionConsultingPage'
import { CustomHomesPage } from '../pages/CustomHomesPage'
import { RenovationsPage } from '../pages/RenovationsPage'
import { RemodelingPage } from '../pages/RemodelingPage'
import { PortfolioPage } from '../pages/PortfolioPage'
import { ProjectDetailsPage } from '../pages/ProjectDetailsPage'
import { ThreeDProjectsPage } from '../pages/ThreeDProjectsPage'
import { BeforeAfterPage } from '../pages/BeforeAfterPage'
import { ProjectVideosPage } from '../pages/ProjectVideosPage'
import { AboutPage } from '../pages/AboutPage'
import { TeamPage } from '../pages/TeamPage'
import { ProcessPage } from '../pages/ProcessPage'
import { WhyChooseUsPage } from '../pages/WhyChooseUsPage'
import { RealEstatePage } from '../pages/RealEstatePage'
import { TestimonialsPage } from '../pages/TestimonialsPage'
import { FAQsPage } from '../pages/FAQsPage'
import { ContactPage } from '../pages/ContactPage'
import { ConsultationPage } from '../pages/ConsultationPage'
import { NotFoundPage } from '../pages/NotFoundPage'

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      {/* Services */}
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/services/architectural" element={<ArchitecturalServicesPage />} />
      <Route path="/services/consulting" element={<ConstructionConsultingPage />} />
      <Route path="/services/custom-homes" element={<CustomHomesPage />} />
      <Route path="/services/renovations" element={<RenovationsPage />} />
      <Route path="/services/remodeling" element={<RemodelingPage />} />

      {/* Portfolio & Showcases (static routes before :slug) */}
      <Route path="/portfolio" element={<PortfolioPage />} />
      <Route path="/portfolio/3d-projects" element={<ThreeDProjectsPage />} />
      <Route path="/portfolio/transformations" element={<BeforeAfterPage />} />
      <Route path="/portfolio/videos" element={<ProjectVideosPage />} />
      <Route path="/portfolio/:slug" element={<ProjectDetailsPage />} />

      {/* Company & Support */}
      <Route path="/about" element={<AboutPage />} />
      <Route path="/team" element={<TeamPage />} />
      <Route path="/our-process" element={<ProcessPage />} />
      <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
      <Route path="/real-estate" element={<RealEstatePage />} />
      <Route path="/testimonials" element={<TestimonialsPage />} />
      <Route path="/faqs" element={<FAQsPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/consultation" element={<ConsultationPage />} />

      {/* 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
