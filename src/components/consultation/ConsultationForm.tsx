import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Upload, Loader2 } from 'lucide-react'
import { ProjectTypeSelector, PROJECT_TYPES } from './ProjectTypeSelector'
import { FormField } from './FormField'
import { SuccessMessage } from './SuccessMessage'
import { PrimaryButton } from '../common/PrimaryButton'

const consultationSchema = z.object({
  projectType: z.enum(PROJECT_TYPES, {
    message: 'Please select a project type',
  }),
  fullName: z.string().trim().min(2, 'Full name is required (at least 2 characters)'),
  email: z.string().trim().email('Please enter a valid email address'),
  phoneNumber: z
    .string()
    .trim()
    .min(10, 'Please enter a valid 10-digit phone number'),
  projectAddress: z.string().trim().min(5, 'Project address is required'),
  preferredDate: z.string().min(1, 'Preferred consultation date is required'),
  projectTimeline: z.string().min(1, 'Please select a project timeline'),
  preferredContactMethod: z.enum(['Phone', 'Email'], {
    message: 'Please choose a preferred contact method',
  }),
  projectBudget: z.string().optional(),
  projectBrief: z
    .string()
    .trim()
    .min(10, 'Please share a brief description of your project (at least 10 characters)'),
  additionalNotes: z.string().optional(),
})

type ConsultationFormValues = z.infer<typeof consultationSchema>

const inputClass =
  'w-full rounded-xl bg-white border border-[#D9DAD5] px-3.5 py-2.5 text-sm text-[#20252A] placeholder:text-[#6F7880] focus:outline-none focus:border-[#C6A15B] transition-colors'

export const ConsultationForm: React.FC = () => {
  const [submittedData, setSubmittedData] = useState<{
    fullName: string
    projectType: string
  } | null>(null)
  const [inspirationFileName, setInspirationFileName] = useState<string>('')

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ConsultationFormValues>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      projectType: 'Custom Home',
      preferredContactMethod: 'Phone',
      projectTimeline: '3-6 Months',
    },
  })

  const selectedProjectType = watch('projectType')

  const onSubmit = async (data: ConsultationFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 600))
    setSubmittedData({
      fullName: data.fullName,
      projectType: data.projectType,
    })
  }

  if (submittedData) {
    return (
      <SuccessMessage
        fullName={submittedData.fullName}
        projectType={submittedData.projectType}
        onReset={() => {
          setSubmittedData(null)
          setInspirationFileName('')
          reset()
        }}
      />
    )
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl bg-white border border-[#D9DAD5] p-5 space-y-4 shadow-[0_2px_12px_rgba(23,36,49,0.04)]"
    >
      <ProjectTypeSelector
        value={selectedProjectType}
        onChange={(val) => setValue('projectType', val, { shouldValidate: true })}
        error={errors.projectType?.message}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          label="Full Name"
          htmlFor="fullName"
          required
          error={errors.fullName?.message}
        >
          <input
            id="fullName"
            type="text"
            placeholder="e.g. Jordan Miller"
            className={inputClass}
            {...register('fullName')}
          />
        </FormField>

        <FormField label="Email" htmlFor="email" required error={errors.email?.message}>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            className={inputClass}
            {...register('email')}
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          label="Phone Number"
          htmlFor="phoneNumber"
          required
          error={errors.phoneNumber?.message}
        >
          <input
            id="phoneNumber"
            type="tel"
            placeholder="(630) 555-0199"
            className={inputClass}
            {...register('phoneNumber')}
          />
        </FormField>

        <FormField
          label="Project Address"
          htmlFor="projectAddress"
          required
          error={errors.projectAddress?.message}
        >
          <input
            id="projectAddress"
            type="text"
            placeholder="City or street address in Chicagoland"
            className={inputClass}
            {...register('projectAddress')}
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          label="Preferred Consultation Date"
          htmlFor="preferredDate"
          required
          error={errors.preferredDate?.message}
        >
          <input
            id="preferredDate"
            type="date"
            className={inputClass}
            {...register('preferredDate')}
          />
        </FormField>

        <FormField
          label="Project Timeline"
          htmlFor="projectTimeline"
          required
          error={errors.projectTimeline?.message}
        >
          <select id="projectTimeline" className={inputClass} {...register('projectTimeline')}>
            <option value="Immediately">Immediately</option>
            <option value="1-3 Months">1–3 Months</option>
            <option value="3-6 Months">3–6 Months</option>
            <option value="6-12 Months">6–12 Months</option>
            <option value="Planning / Exploring">Planning / Exploring</option>
          </select>
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          label="Preferred Contact Method"
          htmlFor="preferredContactMethod"
          required
          error={errors.preferredContactMethod?.message}
        >
          <select
            id="preferredContactMethod"
            className={inputClass}
            {...register('preferredContactMethod')}
          >
            <option value="Phone">Phone</option>
            <option value="Email">Email</option>
          </select>
        </FormField>

        <FormField
          label="Project Budget (Optional)"
          htmlFor="projectBudget"
          error={errors.projectBudget?.message}
        >
          <select id="projectBudget" className={inputClass} {...register('projectBudget')}>
            <option value="">Prefer to discuss</option>
            <option value="Under $75,000">Under $75,000</option>
            <option value="$75,000 - $150,000">$75,000 – $150,000</option>
            <option value="$150,000 - $350,000">$150,000 – $350,000</option>
            <option value="$350,000+">$350,000+</option>
          </select>
        </FormField>
      </div>

      <FormField
        label="Project Brief"
        htmlFor="projectBrief"
        required
        error={errors.projectBrief?.message}
      >
        <textarea
          id="projectBrief"
          rows={3}
          placeholder="Tell us about your custom home, addition, or remodeling goals..."
          className={inputClass}
          {...register('projectBrief')}
        />
      </FormField>

      <FormField label="Additional Notes (Optional)" htmlFor="additionalNotes">
        <textarea
          id="additionalNotes"
          rows={2}
          placeholder="Lot status, existing plans, or special accessibility requirements..."
          className={inputClass}
          {...register('additionalNotes')}
        />
      </FormField>

      <FormField
        label="Inspiration Image (Optional)"
        htmlFor="inspirationImage"
        helperText="Frontend demo only — files are not uploaded to a server."
      >
        <label
          htmlFor="inspirationImage"
          className="flex items-center justify-between rounded-xl border border-dashed border-[#D9DAD5] bg-[#F6F5F0] px-4 py-3 text-xs text-[#6F7880] cursor-pointer hover:border-[#C6A15B] transition-colors"
        >
          <span className="truncate">
            {inspirationFileName || 'Choose an architectural or inspiration photo'}
          </span>
          <Upload className="w-4 h-4 text-[#172431] shrink-0 ml-2" />
        </label>
        <input
          id="inspirationImage"
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(e) => {
            const file = e.target.files?.[0]
            setInspirationFileName(file ? file.name : '')
          }}
        />
      </FormField>

      <PrimaryButton type="submit" variant="gold" fullWidth disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Submitting Demo Request...
          </>
        ) : (
          'Request Consultation'
        )}
      </PrimaryButton>
    </form>
  )
}
