export const ESPP_DISCOUNT = 0.15

export type EsppInputs = {
  /** Annual eligible salary in dollars */
  salary: number
  /** Contribution percentage of salary (1-15) */
  contributionPct: number
  /** Current ABC share price in dollars */
  sharePrice: number
  /** Expected annual stock growth rate as a percentage (e.g. 7 = 7%) */
  growthPct: number
  /** Number of years to project */
  years: number
}

export type ProjectionPoint = {
  year: number
  contributed: number
  esppValue: number
  marketValue: number
}

export type EsppResult = {
  annualContribution: number
  perPaycheck: number
  totalContributed: number
  finalEsppValue: number
  finalMarketValue: number
  totalGain: number
  totalGainPct: number
  discountAdvantage: number
  totalShares: number
  points: ProjectionPoint[]
}

/**
 * Projects ESPP growth year by year. Each year a full annual contribution buys
 * shares at a 15% discount to that year's price, then all accumulated shares
 * appreciate with the stock. A parallel "market" scenario (no discount) is
 * calculated to illustrate the value the discount adds.
 */
export function projectEspp({
  salary,
  contributionPct,
  sharePrice,
  growthPct,
  years,
}: EsppInputs): EsppResult {
  const annualContribution = salary * (contributionPct / 100)
  const g = growthPct / 100

  let esppShares = 0
  let marketShares = 0

  const points: ProjectionPoint[] = [
    { year: 0, contributed: 0, esppValue: 0, marketValue: 0 },
  ]

  for (let y = 1; y <= years; y++) {
    const priceAtPurchase = sharePrice * Math.pow(1 + g, y - 1)
    const discountedPrice = priceAtPurchase * (1 - ESPP_DISCOUNT)

    esppShares += annualContribution / discountedPrice
    marketShares += annualContribution / priceAtPurchase

    const priceAtYearEnd = sharePrice * Math.pow(1 + g, y)

    points.push({
      year: y,
      contributed: annualContribution * y,
      esppValue: esppShares * priceAtYearEnd,
      marketValue: marketShares * priceAtYearEnd,
    })
  }

  const last = points[points.length - 1]
  const totalContributed = annualContribution * years

  return {
    annualContribution,
    perPaycheck: annualContribution / 26,
    totalContributed,
    finalEsppValue: last.esppValue,
    finalMarketValue: last.marketValue,
    totalGain: last.esppValue - totalContributed,
    totalGainPct:
      totalContributed > 0
        ? ((last.esppValue - totalContributed) / totalContributed) * 100
        : 0,
    discountAdvantage: last.esppValue - last.marketValue,
    totalShares: esppShares,
    points,
  }
}

export const currency = (n: number, fractionDigits = 0) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(n)
