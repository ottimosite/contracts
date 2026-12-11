import { describe, expect, it } from 'vitest'
import { plans } from '../src/plans'

describe('plans', () => {
  it('exposes the three published plans with stable ids and prices', () => {
    expect(plans.map(plan => plan.id)).toEqual(['free', 'improve', 'partner'])
    expect(plans.find(plan => plan.id === 'improve')?.priceUsdMonthly).toBe(199)
    expect(plans.find(plan => plan.id === 'partner')?.priceUsdMonthly).toBe(299)
  })

  it('keeps the free-tier allowances in the published copy', () => {
    const free = plans.find(plan => plan.id === 'free')
    expect(free?.inclusions).toContain('10 audits a month')
    expect(free?.inclusions).toContain('Up to 10 pages per audit')
  })
})