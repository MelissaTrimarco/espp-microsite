import { Download, FileText } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'

export type DocItem = {
  title: string
  form: string
  date: string
  size: string
  featured?: boolean
}

export function DocumentSection({
  heading,
  description,
  docs,
}: {
  heading: string
  description: string
  docs: DocItem[]
}) {
  return (
    <section>
      <h2 className="font-serif text-2xl font-semibold text-foreground">
        {heading}
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      <ul className="mt-5 flex flex-col gap-3">
        {docs.map((doc) => (
          <li
            key={doc.title}
            className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3">
              <span
                className={cn(
                  'flex size-11 shrink-0 items-center justify-center rounded-lg',
                  doc.featured
                    ? 'bg-orange/15 text-orange'
                    : 'bg-secondary text-teal',
                )}
              >
                <FileText className="size-5" aria-hidden="true" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-medium text-foreground">{doc.title}</h3>
                  <Badge variant="secondary">{doc.form}</Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  Filed {doc.date} · PDF · {doc.size}
                </p>
              </div>
            </div>
            <a
              href="#"
              className={cn(
                buttonVariants({ variant: 'outline', size: 'sm' }),
                'shrink-0',
              )}
              aria-label={`Download ${doc.title}`}
            >
              <Download data-icon="inline-start" aria-hidden="true" />
              Download
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
