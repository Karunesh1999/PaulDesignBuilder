import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { MapPin, CheckCircle2, ArrowRight, Expand } from 'lucide-react'
import { PageLayout } from '../components/common/PageLayout'
import { AppImage } from '../components/common/AppImage'
import { PrimaryButton } from '../components/common/PrimaryButton'
import { EmptyState } from '../components/common/EmptyState'
import { BeforeAfterSlider } from '../components/portfolio/BeforeAfterSlider'
import { ImageLightbox } from '../components/portfolio/ImageLightbox'
import { PROJECTS } from '../data/projects'

export const ProjectDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const project = PROJECTS.find((p) => p.slug === slug)

  if (!project) {
    return (
      <PageLayout title="Project Not Found" showBack fallbackPath="/portfolio">
        <EmptyState
          title="Project Not Found"
          description="The requested project showcase could not be located."
          actionLabel="Back to Portfolio"
          onAction={() => {
            window.history.back()
          }}
        />
      </PageLayout>
    )
  }

  const relatedProjects = PROJECTS.filter((p) => p.id !== project.id).slice(0, 2)

  return (
    <PageLayout
      title={project.title}
      subtitle={project.category}
      showBack
      fallbackPath="/portfolio"
    >
      <div className="space-y-6">
        {/* Hero Image */}
        <div className="relative rounded-2xl overflow-hidden bg-[#172431] aspect-[16/10]">
          <AppImage src={project.image} alt={project.title} eager className="w-full h-full" />
          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            aria-label="Open full-screen photo"
            className="absolute bottom-3 right-3 rounded-full bg-[#101B25]/85 text-white px-3 py-1.5 text-[11px] font-medium inline-flex items-center gap-1.5 hover:bg-[#101B25]"
          >
            <Expand className="w-3.5 h-3.5 text-[#C6A15B]" />
            View Gallery
          </button>
        </div>

        {/* Title & Meta */}
        <div className="rounded-2xl bg-white border border-[#D9DAD5] p-5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C6A15B]">
              {project.category}
            </span>
            <span className="text-[11px] font-medium text-[#6F7880] bg-[#F6F5F0] px-2.5 py-0.5 rounded-full border border-[#D9DAD5]">
              {project.yearLabel}
            </span>
          </div>
          <h2 className="font-serif-heading text-2xl font-semibold text-[#172431]">
            {project.title}
          </h2>
          <p className="text-xs text-[#6F7880] flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#C6A15B]" />
            {project.location}
          </p>
          <p className="text-xs sm:text-sm text-[#20252A] leading-relaxed pt-2">
            {project.overview}
          </p>
        </div>

        {/* Project Scope */}
        <section className="rounded-2xl bg-white border border-[#D9DAD5] p-5 space-y-3">
          <h3 className="font-serif-heading text-lg font-semibold text-[#172431]">
            Project Scope
          </h3>
          <ul className="space-y-2">
            {project.scope.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#20252A]">
                <CheckCircle2 className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Gallery Grid */}
        <section className="space-y-3">
          <h3 className="font-serif-heading text-lg font-semibold text-[#172431]">
            Project Photographs
          </h3>
          <div className="grid grid-cols-2 gap-2.5">
            {project.gallery.map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="aspect-[4/3] rounded-xl overflow-hidden border border-[#D9DAD5] bg-[#EAEDEB] focus:outline-none focus:ring-2 focus:ring-[#C6A15B]"
              >
                <AppImage
                  src={img}
                  alt={`${project.title} photo ${idx + 1}`}
                  className="w-full h-full hover:scale-105 transition-transform duration-300"
                />
              </button>
            ))}
          </div>
        </section>

        {/* Before & After Comparison if available */}
        {project.beforeImage && project.afterImage && (
          <section className="space-y-3">
            <h3 className="font-serif-heading text-lg font-semibold text-[#172431]">
              Before &amp; After Transformation
            </h3>
            <BeforeAfterSlider
              beforeImage={project.beforeImage}
              afterImage={project.afterImage}
              alt={project.title}
            />
          </section>
        )}

        {/* CTA */}
        <PrimaryButton to="/consultation" variant="gold" fullWidth>
          Request Similar Project
          <ArrowRight className="w-4 h-4" />
        </PrimaryButton>

        {/* Related Projects */}
        <section className="space-y-3 pt-2">
          <h3 className="font-serif-heading text-lg font-semibold text-[#172431]">
            Related Projects
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {relatedProjects.map((rel) => (
              <Link
                key={rel.id}
                to={`/portfolio/${rel.slug}`}
                className="rounded-2xl bg-white border border-[#D9DAD5] overflow-hidden hover:border-[#C6A15B] transition"
              >
                <div className="aspect-[4/3] bg-[#EAEDEB]">
                  <AppImage src={rel.image} alt={rel.title} className="w-full h-full" />
                </div>
                <div className="p-2.5">
                  <p className="text-[10px] font-semibold uppercase text-[#C6A15B]">
                    {rel.category}
                  </p>
                  <p className="font-serif-heading text-xs font-semibold text-[#172431] truncate">
                    {rel.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <ImageLightbox
        images={project.gallery}
        activeIndex={lightboxIndex}
        title={project.title}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </PageLayout>
  )
}
