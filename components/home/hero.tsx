import Image from 'next/image'
import Link from 'next/link'
import { Calculator } from 'lucide-react'

import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'
import { EnrollButton } from '@/components/enroll-button'

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-6 md:py-24">
        <div>
          <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-sm font-medium text-teal">
            15% discount on ABC common stock
          </span>
          <h1 className="mt-5 text-balance font-serif text-4xl font-semibold leading-tight text-foreground md:text-5xl">
            Own a piece of what you help build.
          </h1>
          <p className="mt-5 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
            The ABC Company Employee Stock Purchase Plan lets you buy company
            stock at a <span className="font-semibold text-foreground">15%
            discount</span> through automatic payroll contributions. Small
            amounts each paycheck can grow into something meaningful.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <EnrollButton size="lg" />
            <Link
              href="/calculator"
              className={cn(
                buttonVariants({ variant: 'outline', size: 'lg' }),
                'h-11 px-6 text-base',
              )}
            >
              <Calculator data-icon="inline-start" aria-hidden="true" />
              Estimate my growth
            </Link>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4">
            <div>
              <dt className="text-sm text-muted-foreground">Discount</dt>
              <dd className="font-serif text-2xl font-semibold text-foreground">
                15%
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Enrollment</dt>
              <dd className="font-serif text-2xl font-semibold text-foreground">
                ~2 min
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Broker fees</dt>
              <dd className="font-serif text-2xl font-semibold text-foreground">
                $0
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
            <Image
              src="/images/hero.png"
              alt="ABC Company headquarters building at golden hour"
              width={800}
              height={900}
              priority
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
