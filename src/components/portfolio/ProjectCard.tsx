import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import type { Project } from '../../types'
import { AppImage } from '../common/AppImage'

interface ProjectCardProps {
  project: Project
  tall?: boolean
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, tall = false }) => {
  return (
    <Link
      to={`/portfolio/${project.slug}`}
      className="group block break-inside-avoid rounded-2xl bg-white border border-[#D9DAD5] overflow-hidden hover:border-[#C6A15B] transition-colors shadow-[0_2px_10px_rgba(23,36,49,0.04)]"
    >
      <div
        className={`w-full bg-[#EAEDEB] overflow-hidden ${
          tall ? 'aspect-[3/4]' : 'aspect-[4/3]'
        }`}
      >
        <AppImage
          src={project.image}
          alt={project.title}
          className="w-full h-full group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-3">
        <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#C6A15B]">
          {project.category}
        </span>
        <h3 className="font-serif-heading text-sm font-semibold text-[#172431] mt-0.5 leading-snug">
          {project.title}
        </h3>
        <p className="text-[11px] text-[#6F7880] flex items-center gap-1 mt-1.5 truncate">
          <MapPin className="w-3 h-3 text-[#C6A15B] shrink-0" />
          {project.location}
        </p>
      </div>
    </Link>
  )
}
