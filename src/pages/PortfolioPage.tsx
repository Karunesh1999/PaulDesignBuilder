import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Box, SplitSquareHorizontal, Video } from 'lucide-react'
import { PageLayout } from '../components/common/PageLayout'
import { SearchBar } from '../components/common/SearchBar'
import { FilterChips } from '../components/common/FilterChips'
import { ProjectGrid } from '../components/portfolio/ProjectGrid'
import { PROJECTS } from '../data/projects'
import type { ProjectCategory } from '../types'

const PORTFOLIO_CATEGORIES: readonly ProjectCategory[] = [
  'All',
  'Custom Homes',
  'Renovations',
  'Additions',
  'Kitchens',
  'Bathrooms',
  'Basements',
]

export const PortfolioPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All')

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.category === selectedCategory
      const query = searchQuery.trim().toLowerCase()
      const matchesSearch =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.location.toLowerCase().includes(query) ||
        project.category.toLowerCase().includes(query)
      return matchesCategory && matchesSearch
    })
  }, [searchQuery, selectedCategory])

  return (
    <PageLayout title="Portfolio" subtitle="Chicagoland Showcases" showBack>
      <div className="space-y-4">
        {/* Quick Showcase Links */}
        <div className="grid grid-cols-3 gap-2">
          <Link
            to="/portfolio/3d-projects"
            className="rounded-xl bg-white border border-[#D9DAD5] p-2.5 flex flex-col items-center text-center gap-1 hover:border-[#C6A15B] transition"
          >
            <Box className="w-4 h-4 text-[#C6A15B]" />
            <span className="text-[11px] font-semibold text-[#172431]">3D Models</span>
          </Link>
          <Link
            to="/portfolio/transformations"
            className="rounded-xl bg-white border border-[#D9DAD5] p-2.5 flex flex-col items-center text-center gap-1 hover:border-[#C6A15B] transition"
          >
            <SplitSquareHorizontal className="w-4 h-4 text-[#C6A15B]" />
            <span className="text-[11px] font-semibold text-[#172431]">Before &amp; After</span>
          </Link>
          <Link
            to="/portfolio/videos"
            className="rounded-xl bg-white border border-[#D9DAD5] p-2.5 flex flex-col items-center text-center gap-1 hover:border-[#C6A15B] transition"
          >
            <Video className="w-4 h-4 text-[#C6A15B]" />
            <span className="text-[11px] font-semibold text-[#172431]">Videos</span>
          </Link>
        </div>

        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search projects by title or location..."
        />

        <FilterChips
          options={PORTFOLIO_CATEGORIES}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />

        <ProjectGrid
          projects={filteredProjects}
          onResetFilters={() => {
            setSearchQuery('')
            setSelectedCategory('All')
          }}
        />
      </div>
    </PageLayout>
  )
}
