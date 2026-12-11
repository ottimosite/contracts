import type { Category } from './domain'

/**
 * The five categories a live audit measures. `Category` also includes
 * `usability`, which is product direction but not collected by the live
 * engine; keeping the narrow alias here prevents an engine from accepting
 * a category it cannot measure.
 */
export type AuditCategory = Exclude<Category, 'usability'>

export const AUDIT_CATEGORIES: readonly AuditCategory[] = [
  'performance',
  'accessibility',
  'seo',
  'technical',
  'ai',
] as const