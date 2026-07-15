import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { EnrollCta } from '@/components/enroll-cta'
import { Hero } from '@/components/home/hero'
import { Benefits } from '@/components/home/benefits'
import { History } from '@/components/home/history'
import { HowItWorks } from '@/components/home/how-it-works'

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Benefits />
        <History />
        <HowItWorks />
        <EnrollCta />
      </main>
      <SiteFooter />
    </div>
  )
}
