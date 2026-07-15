import { EnrollButton } from '@/components/enroll-button'

type EnrollCtaProps = {
  title?: string
  description?: string
}

export function EnrollCta({
  title = 'Ready to own a piece of ABC Company?',
  description = 'Enrollment takes about two minutes. Choose your contribution and start buying stock at a 15% discount on the next offering date.',
}: EnrollCtaProps) {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6 md:py-16">
      <div className="flex flex-col items-start gap-6 rounded-2xl bg-primary px-6 py-10 text-primary-foreground md:flex-row md:items-center md:justify-between md:px-12">
        <div className="max-w-xl">
          <h2 className="text-balance font-serif text-2xl font-semibold md:text-3xl">
            {title}
          </h2>
          <p className="mt-3 text-pretty leading-relaxed text-primary-foreground/75">
            {description}
          </p>
        </div>
        <EnrollButton size="lg" className="shrink-0" />
      </div>
    </section>
  )
}
