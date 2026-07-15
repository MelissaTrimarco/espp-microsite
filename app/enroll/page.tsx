import type { Metadata } from 'next'

import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { EnrollForm } from '@/components/enroll/enroll-form'

export const metadata: Metadata = {
  title: 'Enroll in the ESPP — ABC Company',
  description:
    'Enroll in the ABC Company Employee Stock Purchase Plan and choose your payroll contribution rate.',
}

export default function EnrollPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b border-border bg-card">
          <div className="mx-auto w-full max-w-6xl px-4 py-12 text-center md:px-6 md:py-16">
            <span className="text-sm font-semibold uppercase tracking-wide text-teal">
              Enrollment
            </span>
            <h1 className="mt-3 text-balance font-serif text-4xl font-semibold text-foreground">
              Start buying ABC stock at 15% off
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              It only takes a couple of minutes. You can change your
              contribution rate at the next enrollment window.
            </p>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6 md:py-16">
          <EnrollForm />
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
