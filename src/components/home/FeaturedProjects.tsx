import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { PROJECTS } from '../../data/projects'
import { SectionHeading } from '../common/SectionHeading'
import { AppImage } from '../common/AppImage'
import { PrimaryButton } from '../common/PrimaryButton'

export const FeaturedProjects: React.FC = () => {
  const featured = PROJECTS.filter((p) => p.isFeatured).slice(0, 4)

  return (
    <section className="space-y-4">
      <SectionHeading
        eyebrow="Craftsmanship"
        title="Featured Portfolio"
        actionLabel="View All"
        actionTo="/portfolio"
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {featured.map((project) => (
          <Link
            key={project.id}
            to={`/portfolio/${project.slug}`}
            className="group rounded-2xl bg-white border border-[#D9DAD5] overflow-hidden hover:border-[#C6A15B] transition-colors flex flex-col"
          >
            <div className="aspect-[4/3] w-full bg-[#EAEDEB] overflow-hidden">
              <AppImage
                src={project.image}
                alt={project.title}
                className="w-full h-full group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-3 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#C6A15B]">
                  {project.category}
                </span>
                <h3 className="font-serif-heading text-xs sm:text-sm font-semibold text-[#172431] mt-0.5 line-clamp-2 leading-snug">
                  {project.title}
                </h3>
              </div>
              <p className="text-[11px] text-[#6F7880] flex items-center gap-1 mt-2 truncate">
                <MapPin className="w-3 h-3 shrink-0 text-[#C6A15B]" />
                {project.location}
              </p>
            </div>
          </Link>
        ))}
      </div>

      <PrimaryButton to="/portfolio" variant="navy" fullWidth className="sm:w-auto">
        View Full Portfolio
      </PrimaryButton>
    </section>
  )
}
