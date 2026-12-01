import React from 'react'
import { CheckCircle2, ArrowLeft } from 'lucide-react'
import { PrimaryButton } from '../common/PrimaryButton'

interface SuccessMessageProps {
  projectType: string
  fullName: string
  onReset: () => void
}

export const SuccessMessage: React.FC<SuccessMessageProps> = ({
  projectType,
  fullName,
  onReset,
}) => {
  return (
    <div className="rounded-2xl bg-white border border-[#D9DAD5] p-6 text-center space-y-4 shadow-sm">
      <div className="w-14 h-14 rounded-full bg-[#172431] text-[#C6A15B] flex items-center justify-center mx-auto">
        <CheckCircle2 className="w-7 h-7" />
      </div>

      <div className="space-y-1.5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C6A15B]">
          Demo Submission Confirmed
        </p>
        <h2 className="font-serif-heading text-2xl font-semibold text-[#172431]">
          Thank You, {fullName}
        </h2>
        <p className="text-xs sm:text-sm text-[#6F7880] leading-relaxed max-w-md mx-auto">
          Your consultation request has been validated in this frontend demo. Because no backend
          API is connected yet, inquiries are not transmitted to Paul Design Builders.
        </p>
      </div>

      <div className="rounded-xl bg-[#F6F5F0] border border-[#D9DAD5] p-3.5 text-xs text-[#20252A]">
        <span className="text-[#6F7880]">Submitted Project Type: </span>
        <span className="font-semibold text-[#172431]">{projectType}</span>
      </div>

      <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
        <PrimaryButton to="/" variant="gold" fullWidth>
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </PrimaryButton>
        <PrimaryButton type="button" variant="outline" fullWidth onClick={onReset}>
          Submit Another Demo
        </PrimaryButton>
      </div>
    </div>
  )
}
