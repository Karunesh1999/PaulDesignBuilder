import React from 'react'
import type { Project } from '../../types'
import { ProjectCard } from './ProjectCard'
import { EmptyState } from '../common/EmptyState'

interface ProjectGridProps {
  projects: Project[]
  onResetFilters?: () => void
}

export const ProjectGrid: React.FC<ProjectGridProps> = ({ projects, onResetFilters }) => {
  if (projects.length === 0) {
    return (
      <EmptyState
        title="No matching projects"
        description="Try another keyword or switch to All categories."
        actionLabel={onResetFilters ? 'Show All Projects' : undefined}
        onAction={onResetFilters}
      />
    )
  }

  return (
    <div className="columns-2 md:columns-3 gap-3 space-y-3">
      {projects.map((project, index) => (
        <ProjectCard key={project.id} project={project} tall={index % 3 === 0} />
      ))}
    </div>
  )
}
