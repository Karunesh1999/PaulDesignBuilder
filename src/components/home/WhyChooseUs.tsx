import React from 'react'
import { Leaf, Compass, Zap } from 'lucide-react'
import { SectionHeading } from '../common/SectionHeading'

const PILLARS = [
  {
    icon: Leaf,
    title: 'Eco-Friendly Practices',
    description: 'Sustainable building materials and responsible site practices.',
  },
  {
    icon: Compass,
    title: 'Customizable Designs',
    description: 'In-house architectural drafting tailored to your lifestyle.',
  },
  {
    icon: Zap,
    title: 'Energy Efficiency',
    description: 'High-performance insulation, glazing, and mechanical systems.',
  },
]

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="space-y-4">
      <SectionHeading
        eyebrow="The Paul Difference"
        title="Why Choose Us"
        actionLabel="Learn More"
        actionTo="/why-choose-us"
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {PILLARS.map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.title}
              className="rounded-2xl bg-white border border-[#D9DAD5] p-4 flex items-start gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[#172431] text-[#D8BB83] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-serif-heading text-sm font-semibold text-[#172431]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#6F7880] mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
