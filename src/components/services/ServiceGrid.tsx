import React from 'react'
import type { Service } from '../../types'
import { ServiceCard } from './ServiceCard'
import { EmptyState } from '../common/EmptyState'

interface ServiceGridProps {
  services: Service[]
  onResetFilters?: () => void
}

export const ServiceGrid: React.FC<ServiceGridProps> = ({ services, onResetFilters }) => {
  if (services.length === 0) {
    return (
      <EmptyState
        title="No matching services"
        description="Try another search keyword or reset the service category filter."
        actionLabel={onResetFilters ? 'Reset Filters' : undefined}
        onAction={onResetFilters}
      />
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {services.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </div>
  )
}
