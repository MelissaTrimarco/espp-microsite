import Link from 'next/link'
import { TrendingUp } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 md:grid-cols-4 md:px-6">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-lg bg-orange text-orange-foreground">
              <TrendingUp className="size-5" aria-hidden="true" />
            </span>
            <span className="font-serif text-lg font-semibold">ABC Company</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-primary-foreground/70">
            The ABC Company Employee Stock Purchase Plan lets eligible employees
            buy ABC common stock at a 15% discount through convenient payroll
            deductions.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold">Plan</h2>
          <ul className="mt-4 flex flex-col gap-2 text-sm text-primary-foreground/70">
            <li>
              <Link href="/" className="hover:text-primary-foreground">
                Overview
              </Link>
            </li>
            <li>
              <Link href="/calculator" className="hover:text-primary-foreground">
                Growth calculator
              </Link>
            </li>
            <li>
              <Link href="/enroll" className="hover:text-primary-foreground">
                Enroll
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold">Investors</h2>
          <ul className="mt-4 flex flex-col gap-2 text-sm text-primary-foreground/70">
            <li>
              <Link href="/documents" className="hover:text-primary-foreground">
                Annual report (10-K)
              </Link>
            </li>
            <li>
              <Link href="/documents" className="hover:text-primary-foreground">
                Proxy statement
              </Link>
            </li>
            <li>
              <Link href="/documents" className="hover:text-primary-foreground">
                All documents
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto w-full max-w-6xl px-4 py-6 md:px-6">
          <p className="text-xs leading-relaxed text-primary-foreground/60">
            ABC Company is a fictional company created for demonstration
            purposes. This site is illustrative only and is not investment
            advice or an offer to sell securities. Estimated returns are
            hypothetical and not a guarantee of future performance.
          </p>
        </div>
      </div>
    </footer>
  )
}
