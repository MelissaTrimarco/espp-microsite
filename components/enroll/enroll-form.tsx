'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { CheckCircle2, ArrowRight } from 'lucide-react'

import { cn } from '@/lib/utils'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { Separator } from '@/components/ui/separator'
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldDescription,
} from '@/components/ui/field'
import { currency } from '@/lib/espp'

export function EnrollForm() {
  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState('')
  const [employeeId, setEmployeeId] = useState('')
  const [email, setEmail] = useState('')
  const [salary, setSalary] = useState(80000)
  const [contributionPct, setContributionPct] = useState(10)
  const [agree, setAgree] = useState(false)

  const perPaycheck = useMemo(
    () => (salary * (contributionPct / 100)) / 26,
    [salary, contributionPct],
  )

  const valid = name && employeeId && email && agree

  if (submitted) {
    return (
      <Card className="mx-auto max-w-xl">
        <CardContent className="flex flex-col items-center gap-4 py-10 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-teal/15 text-teal">
            <CheckCircle2 className="size-8" aria-hidden="true" />
          </span>
          <h2 className="font-serif text-2xl font-semibold text-foreground">
            You&apos;re enrolled, {name.split(' ')[0] || 'welcome'}!
          </h2>
          <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
            We&apos;ve recorded your election of{' '}
            <span className="font-semibold text-foreground">
              {contributionPct}%
            </span>{' '}
            (about {currency(perPaycheck)}
            {' per paycheck'}). You&apos;ll receive a confirmation email at{' '}
            {email} before the next offering period begins.
          </p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <Link href="/calculator" className={cn(buttonVariants())}>
              Revisit the calculator
            </Link>
            <Link
              href="/"
              className={cn(buttonVariants({ variant: 'outline' }))}
            >
              Back to overview
            </Link>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="mx-auto max-w-xl">
      <CardHeader>
        <CardTitle>Enroll in the ESPP</CardTitle>
        <CardDescription>
          Confirm your details and choose your contribution for the upcoming
          offering period.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (valid) setSubmitted(true)
          }}
        >
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="name">Full name</FieldLabel>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jordan Rivera"
                required
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="employeeId">Employee ID</FieldLabel>
              <Input
                id="employeeId"
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                placeholder="ABC-000000"
                required
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="email">Work email</FieldLabel>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@abccompany.com"
                required
              />
            </Field>

            <Separator />

            <Field>
              <div className="flex items-baseline justify-between">
                <FieldLabel htmlFor="contribution">
                  Contribution rate
                </FieldLabel>
                <span className="font-serif text-lg font-semibold text-primary tabular-nums">
                  {contributionPct}%
                </span>
              </div>
              <Slider
                id="contribution"
                value={[contributionPct]}
                min={1}
                max={15}
                step={1}
                onValueChange={(v) =>
                  setContributionPct(Array.isArray(v) ? v[0] : v)
                }
                aria-label="Contribution rate"
              />
              <FieldDescription>
                About {currency(perPaycheck)} per paycheck, purchased at a 15%
                discount.
              </FieldDescription>
            </Field>

            <Field orientation="horizontal">
              <Checkbox
                id="agree"
                checked={agree}
                onCheckedChange={(v) => setAgree(v === true)}
              />
              <FieldLabel htmlFor="agree" className="font-normal">
                I have reviewed the{' '}
                <Link
                  href="/documents"
                  className="font-medium text-teal underline underline-offset-4"
                >
                  plan documents
                </Link>{' '}
                and agree to the ESPP terms.
              </FieldLabel>
            </Field>

            <Button
              type="submit"
              disabled={!valid}
              className="h-11 bg-orange text-orange-foreground hover:bg-orange/90 text-base font-semibold"
            >
              Complete enrollment
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </Button>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
