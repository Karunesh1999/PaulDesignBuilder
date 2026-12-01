import React from 'react'
import { Link } from 'react-router-dom'
import { PROCESS_STEPS } from '../../data/process'

export const ProcessSection: React.FC = () => {
  return (
    <section className="rounded-2xl bg-[#172431] text-white p-5 space-y-4">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D8BB83]">
            How We Work
          </p>
          <h2 className="font-serif-heading text-xl font-semibold text-white mt-0.5">
            Our 5-Step Process
          </h2>
        </div>
        <Link
          to="/our-process"
          className="text-xs font-semibold text-[#D8BB83] border-b border-[#C6A15B] pb-0.5"
        >
          Details
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
        {PROCESS_STEPS.map((step) => (
          <div
            key={step.stepNumber}
            className="rounded-xl bg-[#243646]/80 border border-white/10 p-3 flex sm:flex-col items-center sm:items-start gap-3 sm:gap-1.5"
          >
            <span className="w-7 h-7 rounded-full bg-[#C6A15B] text-[#101B25] text-xs font-bold flex items-center justify-center shrink-0">
              {step.stepNumber}
            </span>
            <div className="min-w-0">
              <h3 className="text-xs font-semibold text-white">{step.title}</h3>
              <p className="text-[11px] text-white/70 line-clamp-1">{step.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
