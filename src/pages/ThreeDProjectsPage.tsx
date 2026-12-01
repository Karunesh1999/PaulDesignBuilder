import React, { useState } from 'react'
import { Box, MapPin, Eye, ArrowRight } from 'lucide-react'
import { PageLayout } from '../components/common/PageLayout'
import { AppImage } from '../components/common/AppImage'
import { PrimaryButton } from '../components/common/PrimaryButton'
import { THREE_D_PROJECTS } from '../data/projects'
import type { ThreeDProject } from '../types'

export const ThreeDProjectsPage: React.FC = () => {
  const [activeModel, setActiveModel] = useState<ThreeDProject>(THREE_D_PROJECTS[0])

  return (
    <PageLayout
      title="3D Project Showcase"
      subtitle="Architectural Visualization"
      showBack
      fallbackPath="/portfolio"
    >
      <div className="space-y-6">
        {/* Dedicated 3D Presentation Area */}
        <section className="rounded-2xl bg-[#172431] text-white overflow-hidden border border-[#243646]">
          <div className="relative aspect-[16/10] bg-[#101B25]">
            <AppImage
              src={activeModel.renderView}
              alt={activeModel.title}
              eager
              className="w-full h-full opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101B25] via-transparent to-transparent" />
            <div className="absolute top-3 left-3 rounded-full bg-[#101B25]/85 border border-[#C6A15B]/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#D8BB83] inline-flex items-center gap-1.5">
              <Box className="w-3.5 h-3.5" />
              3D Visualization Preview
            </div>
          </div>

          <div className="p-5 space-y-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C6A15B]">
                {activeModel.category}
              </p>
              <h2 className="font-serif-heading text-xl font-semibold text-white mt-0.5">
                {activeModel.title}
              </h2>
              <p className="text-xs text-white/75 flex items-center gap-1 mt-1">
                <MapPin className="w-3.5 h-3.5 text-[#C6A15B]" />
                {activeModel.location}
              </p>
            </div>

            <p className="text-xs text-white/80 leading-relaxed">{activeModel.description}</p>

            <div className="flex flex-wrap gap-2">
              {activeModel.specs.map((spec) => (
                <span
                  key={spec}
                  className="rounded-lg bg-white/10 px-2.5 py-1 text-[11px] text-white/90"
                >
                  {spec}
                </span>
              ))}
            </div>

            <p className="text-[11px] text-[#D8BB83]/85 bg-[#101B25]/70 rounded-xl px-3 py-2 border border-white/10">
              Preview Mode: Interactive WebGL/CAD 3D model files are presented here as architectural
              concept previews. Full 3D walkthroughs are shared during design consultations.
            </p>
          </div>
        </section>

        {/* Thumbnails List */}
        <section className="space-y-3">
          <h3 className="font-serif-heading text-lg font-semibold text-[#172431]">
            Select Visualization Study
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {THREE_D_PROJECTS.map((item) => {
              const selected = item.id === activeModel.id
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl bg-white border overflow-hidden transition ${
                    selected
                      ? 'border-[#C6A15B] ring-1 ring-[#C6A15B]'
                      : 'border-[#D9DAD5]'
                  }`}
                >
                  <div className="aspect-[16/10] bg-[#EAEDEB]">
                    <AppImage src={item.thumbnail} alt={item.title} className="w-full h-full" />
                  </div>
                  <div className="p-3.5 space-y-2">
                    <h4 className="font-serif-heading text-sm font-semibold text-[#172431] leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-[#6F7880] flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#C6A15B]" />
                      {item.location}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveModel(item)}
                      className={`w-full rounded-xl py-2 px-3 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition ${
                        selected
                          ? 'bg-[#172431] text-[#D8BB83]'
                          : 'bg-[#F6F5F0] text-[#172431] border border-[#D9DAD5] hover:border-[#C6A15B]'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      {selected ? 'Viewing Preview' : 'View 3D Model'}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <PrimaryButton to="/consultation" variant="gold" fullWidth>
          Request 3D Architectural Concept
          <ArrowRight className="w-4 h-4" />
        </PrimaryButton>
      </div>
    </PageLayout>
  )
}
