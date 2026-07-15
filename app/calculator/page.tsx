import type { Metadata } from 'next'

import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { EnrollCta } from '@/components/enroll-cta'
import { EsppCalculator } from '@/components/calculator/espp-calculator'

export const metadata: Metadata = {
  title: 'ESPP Growth Calculator — ABC Company',
  description:
    'Estimate how your ABC Company ESPP payroll contributions could grow over five years, including the 15% discount.',
}

export default function CalculatorPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b border-border bg-card">
          <div className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6 md:py-16">
            <span className="text-sm font-semibold uppercase tracking-wide text-teal">
              Growth calculator
            </span>
            <h1 className="mt-3 max-w-2xl text-balance font-serif text-4xl font-semibold text-foreground">
              See what your contributions could become
            </h1>
            <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Adjust the sliders to model your payroll contributions against the
              current stock price. We apply the 15% ESPP discount and project the
              value five years out.
            </p>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6">
          <EsppCalculator />
          <p className="mt-6 max-w-3xl text-xs leading-relaxed text-muted-foreground">
            These figures are hypothetical illustrations only and assume a
            constant annual growth rate applied evenly across the period. Actual
            stock performance will vary and may result in a loss. This tool is
            not investment advice. Consult the plan documents and a financial
            advisor before enrolling.
          </p>
        </section>

        <EnrollCta />
      </main>
      <SiteFooter />
    </div>
  )
}
