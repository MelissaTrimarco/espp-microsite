'use client'

import { useMemo, useState } from 'react'
import { Area, AreaChart, CartesianGrid, Line, XAxis, YAxis } from 'recharts'
import { TrendingUp, Sparkles, Wallet, PiggyBank } from 'lucide-react'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import { Slider } from '@/components/ui/slider'
import { Separator } from '@/components/ui/separator'
import { EnrollButton } from '@/components/enroll-button'
import { currency, projectEspp } from '@/lib/espp'

const chartConfig = {
  esppValue: { label: 'ESPP value', color: 'var(--chart-2)' },
  contributed: { label: 'You contributed', color: 'var(--chart-1)' },
  marketValue: { label: 'Without discount', color: 'var(--chart-3)' },
} satisfies ChartConfig

const YEARS = 5

function SliderRow({
  label,
  value,
  display,
  min,
  max,
  step,
  onChange,
}: {
  label: string
  value: number
  display: string
  min: number
  max: number
  step: number
  onChange: (v: number) => void
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label className="text-sm font-medium text-foreground">{label}</label>
        <span className="font-serif text-lg font-semibold text-primary tabular-nums">
          {display}
        </span>
      </div>
      <Slider
        className="mt-3"
        value={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={(v) => onChange(Array.isArray(v) ? v[0] : v)}
        aria-label={label}
      />
    </div>
  )
}

function Stat({
  icon: Icon,
  label,
  value,
  sub,
  highlight,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
  sub?: string
  highlight?: boolean
}) {
  return (
    <div
      className={
        highlight
          ? 'rounded-xl border border-orange/30 bg-orange/10 p-4'
          : 'rounded-xl border border-border bg-card p-4'
      }
    >
      <div className="flex items-center gap-2 text-muted-foreground">
        <Icon className="size-4" />
        <span className="text-xs font-medium">{label}</span>
      </div>
      <p className="mt-2 font-serif text-2xl font-semibold text-foreground tabular-nums">
        {value}
      </p>
      {sub ? (
        <p className="mt-1 text-xs text-muted-foreground">{sub}</p>
      ) : null}
    </div>
  )
}

export function EsppCalculator() {
  const [salary, setSalary] = useState(80000)
  const [contributionPct, setContributionPct] = useState(10)
  const [sharePrice, setSharePrice] = useState(45)
  const [growthPct, setGrowthPct] = useState(7)

  const result = useMemo(
    () =>
      projectEspp({
        salary,
        contributionPct,
        sharePrice,
        growthPct,
        years: YEARS,
      }),
    [salary, contributionPct, sharePrice, growthPct],
  )

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Your contribution</CardTitle>
          <CardDescription>
            Drag the sliders to match your situation. Everything updates
            instantly.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <SliderRow
            label="Annual eligible salary"
            value={salary}
            display={currency(salary)}
            min={30000}
            max={300000}
            step={1000}
            onChange={setSalary}
          />
          <SliderRow
            label="Contribution rate"
            value={contributionPct}
            display={`${contributionPct}%`}
            min={1}
            max={15}
            step={1}
            onChange={setContributionPct}
          />
          <SliderRow
            label="Current ABC share price"
            value={sharePrice}
            display={currency(sharePrice)}
            min={10}
            max={300}
            step={1}
            onChange={setSharePrice}
          />
          <SliderRow
            label="Assumed annual stock growth"
            value={growthPct}
            display={`${growthPct}%`}
            min={0}
            max={15}
            step={1}
            onChange={setGrowthPct}
          />

          <Separator />

          <div className="flex items-center justify-between rounded-xl bg-secondary p-4">
            <div>
              <p className="text-sm text-secondary-foreground/80">
                Set aside each paycheck
              </p>
              <p className="text-xs text-muted-foreground">
                Based on 26 pay periods per year
              </p>
            </div>
            <span className="font-serif text-2xl font-semibold text-primary tabular-nums">
              {currency(result.perPaycheck)}
            </span>
          </div>
        </CardContent>
      </Card>

      <Card className="lg:col-span-3">
        <CardHeader>
          <CardTitle>Projected growth over {YEARS} years</CardTitle>
          <CardDescription>
            Buying at a 15% discount gives every contribution an immediate head
            start.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat
              icon={Wallet}
              label="You contribute"
              value={currency(result.totalContributed)}
            />
            <Stat
              icon={TrendingUp}
              label={`Value in ${YEARS} yrs`}
              value={currency(result.finalEsppValue)}
              highlight
            />
            <Stat
              icon={PiggyBank}
              label="Total gain"
              value={currency(result.totalGain)}
              sub={`+${result.totalGainPct.toFixed(0)}% vs contributed`}
            />
            <Stat
              icon={Sparkles}
              label="Discount advantage"
              value={currency(result.discountAdvantage)}
              sub="vs buying at market price"
            />
          </div>

          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <AreaChart
              data={result.points}
              margin={{ left: 4, right: 8, top: 8 }}
            >
              <defs>
                <linearGradient id="fillEspp" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="var(--color-esppValue)"
                    stopOpacity={0.35}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-esppValue)"
                    stopOpacity={0.02}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis
                dataKey="year"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(v) => (v === 0 ? 'Now' : `Yr ${v}`)}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={52}
                tickFormatter={(v) =>
                  v >= 1000 ? `$${Math.round(v / 1000)}k` : `$${v}`
                }
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    labelFormatter={(label) =>
                      label === 0 ? 'Today' : `Year ${label}`
                    }
                    formatter={(value, name) => (
                      <div className="flex w-full items-center justify-between gap-4">
                        <span className="text-muted-foreground">
                          {chartConfig[name as keyof typeof chartConfig]?.label}
                        </span>
                        <span className="font-medium tabular-nums text-foreground">
                          {currency(Number(value))}
                        </span>
                      </div>
                    )}
                  />
                }
              />
              <Area
                dataKey="esppValue"
                type="monotone"
                fill="url(#fillEspp)"
                stroke="var(--color-esppValue)"
                strokeWidth={2.5}
              />
              <Line
                dataKey="marketValue"
                type="monotone"
                stroke="var(--color-marketValue)"
                strokeWidth={2}
                strokeDasharray="5 4"
                dot={false}
              />
              <Line
                dataKey="contributed"
                type="monotone"
                stroke="var(--color-contributed)"
                strokeWidth={2}
                dot={false}
              />
              <ChartLegend content={<ChartLegendContent />} />
            </AreaChart>
          </ChartContainer>

          <div className="flex flex-col items-start gap-3 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              Like what you see? Lock in your {contributionPct}% contribution
              for the next offering period.
            </p>
            <EnrollButton />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
