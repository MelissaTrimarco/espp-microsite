import { BadgePercent, CalendarClock, PiggyBank, ShieldCheck } from 'lucide-react'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const benefits = [
  {
    icon: BadgePercent,
    title: '15% built-in discount',
    body: 'Every share is purchased at 85% of the market price, giving you an immediate edge over buying on the open market.',
  },
  {
    icon: CalendarClock,
    title: 'Automatic payroll deductions',
    body: 'Choose a percentage of each paycheck. Contributions are set aside automatically and used to buy stock each offering period.',
  },
  {
    icon: PiggyBank,
    title: 'Start small, stay flexible',
    body: 'Contribute as little as 1% of eligible pay. Adjust or pause your contribution during any enrollment window.',
  },
  {
    icon: ShieldCheck,
    title: 'No brokerage fees',
    body: 'ABC covers the transaction costs of purchasing shares through the plan, so more of your money goes to work.',
  },
]

export function Benefits() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 md:px-6 md:py-20">
      <div className="max-w-2xl">
        <h2 className="text-balance font-serif text-3xl font-semibold text-foreground">
          Why employees join the plan
        </h2>
        <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
          The ESPP is one of the most straightforward ways to build long-term
          ownership in the company you work for every day.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((b) => (
          <Card key={b.title} className="h-full">
            <CardHeader>
              <span className="flex size-11 items-center justify-center rounded-lg bg-secondary text-teal">
                <b.icon className="size-5" aria-hidden="true" />
              </span>
              <CardTitle className="mt-3 text-lg">{b.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {b.body}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
