import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { SERVICES } from '../../data/services'
import { SectionHeading } from '../common/SectionHeading'
import { AppImage } from '../common/AppImage'

export const FeaturedServices: React.FC = () => {
  return (
    <section className="space-y-4">
      <SectionHeading
        eyebrow="What We Build"
        title="Featured Services"
        actionLabel="All Services"
        actionTo="/services"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {SERVICES.map((service) => (
          <Link
            key={service.id}
            to={service.route}
            className="group flex items-center gap-3.5 rounded-2xl bg-white border border-[#D9DAD5] p-3 hover:border-[#C6A15B] transition-colors shadow-[0_2px_10px_rgba(23,36,49,0.04)]"
          >
            <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-[#EAEDEB]">
              <AppImage
                src={service.image}
                alt={service.title}
                className="w-full h-full group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#C6A15B]">
                {service.category}
              </p>
              <h3 className="font-serif-heading text-base font-semibold text-[#172431] leading-snug mt-0.5 truncate">
                {service.title}
              </h3>
              <p className="text-xs text-[#6F7880] line-clamp-2 mt-1 leading-relaxed">
                {service.shortDescription}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-[#6F7880] group-hover:text-[#C6A15B] shrink-0 transition-colors" />
          </Link>
        ))}
      </div>
    </section>
  )
}
