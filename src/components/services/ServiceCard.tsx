import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { Service } from '../../types'
import { AppImage } from '../common/AppImage'

interface ServiceCardProps {
  service: Service
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <article className="rounded-2xl bg-white border border-[#D9DAD5] overflow-hidden shadow-[0_2px_12px_rgba(23,36,49,0.04)] flex flex-col">
      <div className="relative aspect-[16/10] w-full bg-[#EAEDEB] overflow-hidden">
        <AppImage
          src={service.image}
          alt={service.title}
          className="w-full h-full hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-3 left-3 rounded-full bg-[#172431]/90 text-[#D8BB83] text-[10px] font-semibold uppercase tracking-[0.12em] px-3 py-1">
          {service.category}
        </span>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-4">
        <div>
          <h3 className="font-serif-heading text-lg font-semibold text-[#172431] leading-snug">
            {service.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#6F7880] mt-1.5 leading-relaxed">
            {service.shortDescription}
          </p>
        </div>

        <Link
          to={service.route}
          className="inline-flex items-center justify-between w-full rounded-xl bg-[#F6F5F0] hover:bg-[#172431] text-[#172431] hover:text-white border border-[#D9DAD5] hover:border-[#172431] px-4 py-2.5 text-xs font-semibold transition-colors"
        >
          <span>View Details</span>
          <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
        </Link>
      </div>
    </article>
  )
}
