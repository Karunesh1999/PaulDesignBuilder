import React from 'react'
import { PageLayout } from '../components/common/PageLayout'
import { PrimaryButton } from '../components/common/PrimaryButton'
import { AppImage } from '../components/common/AppImage'
import { TEAM_MEMBERS } from '../data/team'

export const TeamPage: React.FC = () => {
  return (
    <PageLayout title="Our Team" subtitle="Family Leadership" showBack fallbackPath="/about">
      <div className="space-y-5">
        <p className="text-xs sm:text-sm text-[#6F7880] leading-relaxed">
          Paul Design Builders is led by a multi-generational family team combining field
          construction supervision, in-house architectural drafting, interior design, and real
          estate expertise.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="rounded-2xl bg-white border border-[#D9DAD5] p-4 space-y-3"
            >
              <div className="flex items-center gap-3.5">
                {member.image ? (
                  <div className="w-16 h-16 rounded-2xl overflow-hidden border border-[#C6A15B]/60 bg-[#EAEDEB] shrink-0">
                    <AppImage
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-top"
                    />
                  </div>
                ) : (
                  <div
                    aria-label={`${member.name} portrait placeholder`}
                    className="w-16 h-16 rounded-2xl bg-[#172431] border border-[#C6A15B]/50 text-[#D8BB83] flex items-center justify-center shrink-0 font-serif-heading text-lg font-semibold"
                  >
                    {member.initials}
                  </div>
                )}
                <div className="min-w-0">
                  <h2 className="font-serif-heading text-base font-semibold text-[#172431]">
                    {member.name}
                  </h2>
                  <p className="text-[11px] font-medium text-[#C6A15B] leading-snug mt-0.5">
                    {member.designation}
                  </p>
                </div>
              </div>

              <p className="text-xs text-[#6F7880] leading-relaxed">{member.description}</p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {member.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-lg bg-[#F6F5F0] border border-[#D9DAD5] px-2.5 py-1 text-[10px] font-medium text-[#172431]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <PrimaryButton to="/consultation" variant="gold" fullWidth>
          Work With Our Team
        </PrimaryButton>
      </div>
    </PageLayout>
  )
}
