export type PlanId = 'free' | 'improve' | 'partner'

export interface PlanDetails {
  id: PlanId
  name: string
  priceUsdMonthly: number
  tagline: string
  inclusions: string[]
}

/**
 * Plan names, prices and inclusions.
 *
 * This is the single source for the public pricing page and the Stripe
 * checkout. It intentionally contains no entitlements: caps live with the
 * plan enforcement code so they can change independently of marketing copy.
 */
export const plans: PlanDetails[] = [
  {
    id: 'free',
    name: 'Explore',
    priceUsdMonthly: 0,
    tagline: 'Audit a client site yourself.',
    inclusions: [
      '1 client website',
      '10 audits a month',
      'Up to 10 pages per audit',
      'Self-serve audits with the full evidence report',
    ],
  },
  {
    id: 'improve',
    name: 'Improve',
    priceUsdMonthly: 199,
    tagline: 'One client site, verified.',
    inclusions: [
      '1 client website',
      '10 audits a month',
      'Up to 10 pages per audit',
      "Done-for-you diagnosis and prioritised action plan for one client site; verification re-audits happen within your plan's audit allowance",
    ],
  },
  {
    id: 'partner',
    name: 'Partner',
    priceUsdMonthly: 299,
    tagline: 'Verification across your client sites.',
    inclusions: [
      'Up to 3 client websites',
      '10 audits a month, shared across client websites',
      'Up to 10 pages per audit',
      "Done-for-you action plans for your client websites; verification re-audits happen within your plan's audit allowance",
      'Monitoring, hands-on — regular re-audits and checks by a person across your client websites, not by a scheduler',
    ],
  },
]