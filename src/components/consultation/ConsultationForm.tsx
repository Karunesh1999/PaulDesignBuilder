import React, { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { format, parseISO } from 'date-fns'
import { Upload, Loader2, Calendar as CalendarIcon } from 'lucide-react'
import { ProjectTypeSelector, PROJECT_TYPES } from './ProjectTypeSelector'
import { FormField } from './FormField'
import { SuccessMessage } from './SuccessMessage'
import { PrimaryButton } from '../common/PrimaryButton'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Calendar } from '../ui/calendar'
import { cn } from '../../lib/utils'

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

const TIMELINE_OPTIONS = [
  'Immediately',
  '1-3 Months',
  '3-6 Months',
  '6-12 Months',
  'Planning / Exploring',
] as const

const BUDGET_OPTIONS = [
  'Prefer to discuss',
  'Under $75,000',
  '$75,000 - $150,000',
  '$150,000 - $350,000',
  '$350,000+',
] as const

export const ConsultationForm: React.FC = () => {
  const [submittedData, setSubmittedData] = useState<{
    fullName: string
    projectType: string
  } | null>(null)
  const [inspirationFileName, setInspirationFileName] = useState<string>('')
  const [dateOpen, setDateOpen] = useState(false)

  const {
    register,
    control,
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
      projectBudget: 'Prefer to discuss',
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
          <Controller
            control={control}
            name="preferredDate"
            render={({ field }) => {
              const selectedDate = field.value ? parseISO(field.value) : undefined
              return (
                <Popover open={dateOpen} onOpenChange={setDateOpen}>
                  <PopoverTrigger asChild>
                    <button
                      id="preferredDate"
                      type="button"
                      className={cn(
                        'flex h-10 w-full items-center justify-between rounded-xl border border-[#D9DAD5] bg-white px-3.5 py-2 text-sm text-left transition-colors focus:outline-none focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B]',
                        !selectedDate && 'text-[#6F7880]'
                      )}
                    >
                      <span className="truncate">
                        {selectedDate ? format(selectedDate, 'PPP') : 'Select consultation date'}
                      </span>
                      <CalendarIcon className="h-4 w-4 text-[#C6A15B] shrink-0 ml-2" />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent align="start">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={(date) => {
                        field.onChange(date ? format(date, 'yyyy-MM-dd') : '')
                        setDateOpen(false)
                      }}
                      disabled={{ before: new Date() }}
                    />
                  </PopoverContent>
                </Popover>
              )
            }}
          />
        </FormField>

        <FormField
          label="Project Timeline"
          htmlFor="projectTimeline"
          required
          error={errors.projectTimeline?.message}
        >
          <Controller
            control={control}
            name="projectTimeline"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="projectTimeline">
                  <SelectValue placeholder="Select timeline" />
                </SelectTrigger>
                <SelectContent>
                  {TIMELINE_OPTIONS.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          label="Preferred Contact Method"
          htmlFor="preferredContactMethod"
          required
          error={errors.preferredContactMethod?.message}
        >
          <Controller
            control={control}
            name="preferredContactMethod"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="preferredContactMethod">
                  <SelectValue placeholder="Select contact method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Phone">Phone</SelectItem>
                  <SelectItem value="Email">Email</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </FormField>

        <FormField
          label="Project Budget (Optional)"
          htmlFor="projectBudget"
          error={errors.projectBudget?.message}
        >
          <Controller
            control={control}
            name="projectBudget"
            render={({ field }) => (
              <Select value={field.value || 'Prefer to discuss'} onValueChange={field.onChange}>
                <SelectTrigger id="projectBudget">
                  <SelectValue placeholder="Prefer to discuss" />
                </SelectTrigger>
                <SelectContent>
                  {BUDGET_OPTIONS.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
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
