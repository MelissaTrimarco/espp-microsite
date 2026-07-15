const steps = [
  {
    step: '01',
    title: 'Enroll & choose a contribution',
    body: 'Pick a percentage of your eligible pay (1%–15%) to set aside during the enrollment window.',
  },
  {
    step: '02',
    title: 'Contribute through payroll',
    body: 'Your selected amount is automatically deducted from each paycheck and held during the offering period.',
  },
  {
    step: '03',
    title: 'Buy at a 15% discount',
    body: 'At the end of the period, your contributions purchase ABC stock at 85% of the market price — automatically.',
  },
]

export function HowItWorks() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 md:px-6 md:py-20">
      <div className="max-w-2xl">
        <h2 className="text-balance font-serif text-3xl font-semibold text-foreground">
          How the ESPP works
        </h2>
        <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
          Three simple steps stand between you and company ownership.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {steps.map((s) => (
          <div
            key={s.step}
            className="rounded-2xl border border-border bg-card p-6"
          >
            <span className="font-serif text-4xl font-semibold text-orange">
              {s.step}
            </span>
            <h3 className="mt-4 text-lg font-semibold text-foreground">
              {s.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {s.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
