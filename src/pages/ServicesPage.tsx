import React, { useState, useMemo } from 'react'
import { PageLayout } from '../components/common/PageLayout'
import { SearchBar } from '../components/common/SearchBar'
import { FilterChips } from '../components/common/FilterChips'
import { ServiceGrid } from '../components/services/ServiceGrid'
import { SERVICES } from '../data/services'
import type { ServiceCategory } from '../types'

const SERVICE_CATEGORIES: readonly ServiceCategory[] = [
  'All Services',
  'Custom Homes',
  'Additions',
  'Renovations',
  'Architecture',
  'Consulting',
]

export const ServicesPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('All Services')

  const filteredServices = useMemo(() => {
    return SERVICES.filter((service) => {
      const matchesCategory =
        selectedCategory === 'All Services' || service.category === selectedCategory
      const query = searchQuery.trim().toLowerCase()
      const matchesSearch =
        !query ||
        service.title.toLowerCase().includes(query) ||
        service.shortDescription.toLowerCase().includes(query) ||
        service.category.toLowerCase().includes(query)
      return matchesCategory && matchesSearch
    })
  }, [searchQuery, selectedCategory])

  return (
    <PageLayout title="Our Services" subtitle="Design-Build Excellence" showBack>
      <div className="space-y-4">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search custom homes, remodeling, consulting..."
        />

        <FilterChips
          options={SERVICE_CATEGORIES}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />

        <ServiceGrid
          services={filteredServices}
          onResetFilters={() => {
            setSearchQuery('')
            setSelectedCategory('All Services')
          }}
        />
      </div>
    </PageLayout>
  )
}
