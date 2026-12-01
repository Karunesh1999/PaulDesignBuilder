import React from 'react'
import { Compass } from 'lucide-react'
import { PageLayout } from '../components/common/PageLayout'
import { PrimaryButton } from '../components/common/PrimaryButton'

export const NotFoundPage: React.FC = () => {
  return (
    <PageLayout title="Page Not Found" showBack>
      <div className="rounded-2xl bg-white border border-[#D9DAD5] p-8 text-center flex flex-col items-center space-y-3 mt-4">
        <div className="w-12 h-12 rounded-full bg-[#172431] text-[#D8BB83] flex items-center justify-center">
          <Compass className="w-6 h-6" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C6A15B]">404</p>
        <h2 className="font-serif-heading text-2xl font-semibold text-[#172431]">
          Page Not Found
        </h2>
        <p className="text-xs sm:text-sm text-[#6F7880] max-w-xs leading-relaxed">
          The page you are looking for does not exist or has been moved.
        </p>
        <PrimaryButton to="/" variant="gold" className="mt-2">
          Back to Home
        </PrimaryButton>
      </div>
    </PageLayout>
  )
}
