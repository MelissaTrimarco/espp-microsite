import type { Metadata } from 'next'

import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { EnrollCta } from '@/components/enroll-cta'
import {
  DocumentSection,
  type DocItem,
} from '@/components/documents/document-section'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export const metadata: Metadata = {
  title: 'Annual Documents & Filings — ABC Company',
  description:
    'Review ABC Company annual reports (10-K), proxy statements, and Employee Stock Purchase Plan documents.',
}

const annualFilings: DocItem[] = [
  {
    title: 'Annual Report (Form 10-K) — Fiscal Year 2024',
    form: '10-K',
    date: 'Feb 14, 2025',
    size: '4.2 MB',
    featured: true,
  },
  {
    title: 'Annual Report (Form 10-K) — Fiscal Year 2023',
    form: '10-K',
    date: 'Feb 16, 2024',
    size: '3.9 MB',
  },
  {
    title: 'Q3 2024 Quarterly Report (Form 10-Q)',
    form: '10-Q',
    date: 'Nov 1, 2024',
    size: '1.6 MB',
  },
]

const governance: DocItem[] = [
  {
    title: '2025 Proxy Statement (Schedule 14A)',
    form: 'DEF 14A',
    date: 'Mar 28, 2025',
    size: '2.8 MB',
    featured: true,
  },
  {
    title: 'Notice of 2025 Annual Meeting of Stockholders',
    form: 'Notice',
    date: 'Mar 28, 2025',
    size: '640 KB',
  },
  {
    title: 'Corporate Governance Guidelines',
    form: 'Policy',
    date: 'Jan 10, 2025',
    size: '420 KB',
  },
]

const planDocs: DocItem[] = [
  {
    title: 'Employee Stock Purchase Plan — Prospectus',
    form: 'S-8',
    date: 'Jan 2, 2025',
    size: '1.1 MB',
    featured: true,
  },
  {
    title: 'ESPP Summary & Enrollment Guide',
    form: 'Guide',
    date: 'Jan 2, 2025',
    size: '780 KB',
  },
  {
    title: 'ESPP Frequently Asked Questions',
    form: 'FAQ',
    date: 'Jan 2, 2025',
    size: '320 KB',
  },
]

const faqs = [
  {
    q: 'Who is eligible to participate in the ESPP?',
    a: 'All full-time and part-time ABC Company employees scheduled to work at least 20 hours per week are eligible to enroll during an open enrollment window.',
  },
  {
    q: 'How is the 15% discount applied?',
    a: 'At the end of each offering period, your accumulated payroll contributions purchase ABC common stock at 85% of the market price, effectively a 15% discount.',
  },
  {
    q: 'Can I change or cancel my contribution?',
    a: 'Yes. You may adjust your contribution rate during each enrollment window and may withdraw from the current offering period at any time, with your contributions returned.',
  },
  {
    q: 'Where can I read the full plan terms?',
    a: 'The complete terms are described in the ESPP Prospectus and Summary above. We recommend reviewing them, along with the latest 10-K, before enrolling.',
  },
]

export default function DocumentsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b border-border bg-card">
          <div className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6 md:py-16">
            <span className="text-sm font-semibold uppercase tracking-wide text-teal">
              Investor relations
            </span>
            <h1 className="mt-3 max-w-2xl text-balance font-serif text-4xl font-semibold text-foreground">
              Annual documents &amp; filings
            </h1>
            <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Everything you need to make an informed decision — from the annual
              report and proxy statement to the full Employee Stock Purchase Plan
              terms.
            </p>
          </div>
        </section>

        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-12 md:px-6 md:py-16">
          <DocumentSection
            heading="Annual & quarterly reports"
            description="Audited financial statements and management discussion of ABC Company's performance and risks."
            docs={annualFilings}
          />
          <DocumentSection
            heading="Proxy & governance"
            description="Materials for the annual meeting of stockholders and how ABC Company is governed."
            docs={governance}
          />
          <DocumentSection
            heading="Stock purchase plan documents"
            description="The official terms, summary, and enrollment materials for the ESPP."
            docs={planDocs}
          />

          <section>
            <h2 className="font-serif text-2xl font-semibold text-foreground">
              ESPP questions, answered
            </h2>
            <Accordion className="mt-5 rounded-xl border border-border bg-card px-4">
              {faqs.map((item) => (
                <AccordionItem key={item.q} value={item.q}>
                  <AccordionTrigger className="text-left text-base font-medium">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        </div>

        <EnrollCta />
      </main>
      <SiteFooter />
    </div>
  )
}
