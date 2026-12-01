import React, { useState, useMemo } from 'react'
import { ChevronDown } from 'lucide-react'
import { PageLayout } from '../components/common/PageLayout'
import { FilterChips } from '../components/common/FilterChips'
import { PrimaryButton } from '../components/common/PrimaryButton'
import { FAQS } from '../data/faqs'

const FAQ_CATEGORIES = ['All', 'General', 'Design & Planning', 'Construction', 'Renovations'] as const
type FaqCategoryFilter = (typeof FAQ_CATEGORIES)[number]

export const FAQsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategoryFilter>('All')
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id)

  const filteredFaqs = useMemo(() => {
    if (selectedCategory === 'All') return FAQS
    return FAQS.filter((faq) => faq.category === selectedCategory)
  }, [selectedCategory])

  return (
    <PageLayout title="FAQs" subtitle="Frequently Asked Questions" showBack>
      <div className="space-y-4">
        <FilterChips
          options={FAQ_CATEGORIES}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />

        <div className="space-y-2.5">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id
            return (
              <div
                key={faq.id}
                className="rounded-2xl bg-white border border-[#D9DAD5] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full px-4 py-4 text-left flex items-center justify-between gap-3"
                >
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#C6A15B] mb-0.5">
                      {faq.category}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-[#172431]">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-[#C6A15B] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 pt-2.5 border-t border-[#EAEDEB] text-xs sm:text-sm text-[#6F7880] leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <PrimaryButton to="/consultation" variant="gold" fullWidth>
          Still Have Questions? Book a Consultation
        </PrimaryButton>
      </div>
    </PageLayout>
  )
}
