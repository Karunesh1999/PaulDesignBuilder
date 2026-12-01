import React, { useState } from 'react'
import { Phone, Mail, MapPin, Navigation, CheckCircle2 } from 'lucide-react'
import { PageLayout } from '../components/common/PageLayout'
import { PrimaryButton } from '../components/common/PrimaryButton'
import { COMPANY_INFO } from '../data/company'

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email, and message.')
      return
    }
    setError('')
    setSent(true)
  }

  return (
    <PageLayout title="Contact Us" subtitle="Downers Grove, IL" showBack>
      <div className="space-y-5">
        {/* Direct Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <a
            href={COMPANY_INFO.phoneHref}
            className="rounded-2xl bg-[#172431] text-white p-4 flex items-center gap-3 hover:bg-[#243646] transition"
          >
            <div className="w-10 h-10 rounded-xl bg-[#C6A15B] text-[#101B25] flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-[#D8BB83]">Call Now</p>
              <p className="text-sm font-semibold">{COMPANY_INFO.phoneDisplay}</p>
            </div>
          </a>

          <a
            href={COMPANY_INFO.emailHref}
            className="rounded-2xl bg-white border border-[#D9DAD5] p-4 flex items-center gap-3 hover:border-[#C6A15B] transition min-w-0"
          >
            <div className="w-10 h-10 rounded-xl bg-[#EAEDEB] text-[#172431] flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-wider text-[#C6A15B] font-semibold">
                Email Us
              </p>
              <p className="text-xs font-semibold text-[#172431] truncate">{COMPANY_INFO.email}</p>
            </div>
          </a>

          <a
            href={COMPANY_INFO.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl bg-white border border-[#D9DAD5] p-4 flex items-center gap-3 hover:border-[#C6A15B] transition"
          >
            <div className="w-10 h-10 rounded-xl bg-[#EAEDEB] text-[#172431] flex items-center justify-center shrink-0">
              <Navigation className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-[#C6A15B] font-semibold">
                Directions
              </p>
              <p className="text-xs font-semibold text-[#172431]">Open Google Maps</p>
            </div>
          </a>
        </div>

        {/* Office Address & Map Preview Card */}
        <section className="rounded-2xl bg-white border border-[#D9DAD5] overflow-hidden">
          <div className="bg-[#172431] text-white p-5 space-y-1.5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D8BB83]">
              Office Location
            </p>
            <p className="font-serif-heading text-lg font-semibold">{COMPANY_INFO.name}</p>
            <p className="text-xs text-white/80 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
              <span>
                {COMPANY_INFO.addressLine1}
                <br />
                {COMPANY_INFO.addressLine2}
              </span>
            </p>
            <p className="text-[11px] text-white/70 pt-1">
              Service Area: {COMPANY_INFO.serviceArea}
            </p>
          </div>
          <div className="p-4 flex items-center justify-between gap-3 bg-[#F6F5F0]">
            <span className="text-xs text-[#6F7880]">
              5107 Washington St., Suite A, Downers Grove
            </span>
            <a
              href={COMPANY_INFO.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#172431] border-b border-[#C6A15B] shrink-0"
            >
              Get Directions
            </a>
          </div>
        </section>

        {/* Quick Contact Form (Demo) */}
        <section className="rounded-2xl bg-white border border-[#D9DAD5] p-5 space-y-4">
          <div>
            <h2 className="font-serif-heading text-lg font-semibold text-[#172431]">
              Send a Quick Message
            </h2>
            <p className="text-xs text-[#6F7880]">
              Frontend demo form — for immediate assistance please call {COMPANY_INFO.phoneDisplay}.
            </p>
          </div>

          {sent ? (
            <div className="rounded-xl bg-[#F6F5F0] border border-[#D9DAD5] p-4 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" />
              <div className="text-xs text-[#20252A] space-y-1">
                <p className="font-semibold text-[#172431]">Demo message recorded</p>
                <p className="text-[#6F7880]">
                  Thank you, {name}. No backend API is connected; use Call Now or Email Us above to
                  reach the team directly.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3" noValidate>
              {error && <p className="text-xs text-red-600">{error}</p>}
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                aria-label="Your Name"
                className="w-full rounded-xl border border-[#D9DAD5] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C6A15B]"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email"
                aria-label="Your Email"
                className="w-full rounded-xl border border-[#D9DAD5] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C6A15B]"
              />
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we help with your project?"
                aria-label="Message"
                className="w-full rounded-xl border border-[#D9DAD5] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C6A15B]"
              />
              <PrimaryButton type="submit" variant="gold" fullWidth>
                Send Demo Message
              </PrimaryButton>
            </form>
          )}
        </section>
      </div>
    </PageLayout>
  )
}
