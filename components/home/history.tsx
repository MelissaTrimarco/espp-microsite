import Image from 'next/image'

const milestones = [
  {
    year: '1998',
    title: 'Founded in a garage',
    body: 'ABC Company opens its doors with a small team and a simple idea: build durable, well-designed products people can trust.',
  },
  {
    year: '2006',
    title: 'Goes public',
    body: 'ABC lists on the exchange under the ticker ABC and launches its first Employee Stock Purchase Plan for all full-time staff.',
  },
  {
    year: '2014',
    title: 'Nationwide expansion',
    body: 'The company grows to more than 5,000 employees across 30 states and opens its flagship headquarters campus.',
  },
  {
    year: '2024',
    title: 'A global company',
    body: 'ABC now serves customers in over 40 countries, with employees continuing to share in that success through the ESPP.',
  },
]

export function History() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 md:grid-cols-2 md:px-6 md:py-20">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wide text-teal">
            Our story
          </span>
          <h2 className="mt-3 text-balance font-serif text-3xl font-semibold text-foreground">
            A brief history of ABC Company
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            For more than 25 years, ABC Company has grown from a scrappy startup
            into a global business — and from the very beginning, employees have
            been invited to share in that growth. The ESPP is our way of saying
            the people who build ABC should be able to own part of it too.
          </p>
          <div className="mt-8 overflow-hidden rounded-2xl border border-border">
            <Image
              src="/images/team.png"
              alt="ABC Company employees collaborating in a modern office"
              width={800}
              height={500}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <ol className="relative border-l border-border pl-8">
          {milestones.map((m) => (
            <li key={m.year} className="mb-10 last:mb-0">
              <span
                className="absolute -left-2.5 flex size-5 items-center justify-center rounded-full bg-teal ring-4 ring-card"
                aria-hidden="true"
              />
              <span className="font-serif text-2xl font-semibold text-primary">
                {m.year}
              </span>
              <h3 className="mt-1 text-lg font-semibold text-foreground">
                {m.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {m.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
