import { describe, expect, it } from 'vitest'
import {
  BROWSER_STORAGE_INVENTORY,
  COMPLIANCE_NAV_LINKS,
  SERVER_RECORDS_INVENTORY,
  THIRD_PARTIES_INVENTORY,
  buildDeletionMailtoHref,
} from '../../app/data/compliance'
import { COOKIE_CONSENT_STORAGE_KEY } from '../../app/utils/cookieConsent'
import { THEME_PREFERENCE_STORAGE_KEY } from '../../app/utils/themePreference'

describe('compliance inventory & deletion mailto helper', () => {
  it('lists all four compliance routes', () => {
    expect(COMPLIANCE_NAV_LINKS.map((item) => item.to)).toEqual([
      '/privacy',
      '/terms',
      '/cookies',
      '/data-deletion',
    ])
  })

  it('tracks active localStorage preferences and planned local stores', () => {
    const keys = BROWSER_STORAGE_INVENTORY.map((item) => item.key)
    expect(keys).toContain(COOKIE_CONSENT_STORAGE_KEY)
    expect(keys).toContain(THEME_PREFERENCE_STORAGE_KEY)
    expect(
      BROWSER_STORAGE_INVENTORY.find((item) => item.key === THEME_PREFERENCE_STORAGE_KEY),
    ).toMatchObject({ category: 'Preferences', status: 'Active now' })
    expect(BROWSER_STORAGE_INVENTORY.some((item) => item.status === 'Active now')).toBe(
      true,
    )
  })

  it('documents schema-backed server tables and future cookie_consent table', () => {
    const sources = SERVER_RECORDS_INVENTORY.map((item) => item.tableOrSource).join('\n')
    for (const expected of [
      'auth.users',
      'student_profiles',
      'terms',
      'subjects',
      'subject_grades',
      'target_grade_plans',
      'work_items',
      'focus_sessions',
      'feedback_reports',
      'cookie_consent',
    ]) {
      expect(sources).toContain(expected)
    }
  })

  it('documents Vercel and Supabase as configured third parties', () => {
    const names = THIRD_PARTIES_INVENTORY.map((item) => item.name)
    expect(names).toContain('Vercel Inc.')
    expect(names).toContain('Supabase Inc.')
  })

  it('builds a properly encoded prefilled deletion mailto link', () => {
    const href = buildDeletionMailtoHref({
      appName: 'Akadi: Student Hub',
      appUrl: 'https://akadi.example',
      contactEmail: 'privacy@akadi.example',
    })

    expect(href.startsWith('mailto:privacy@akadi.example?')).toBe(true)
    expect(href).toContain('subject=Account%20and%20Data%20Deletion%20Request')
    expect(href).toContain(encodeURIComponent('https://akadi.example'))
    expect(href).toContain(encodeURIComponent('Akadi: Student Hub'))
  })
})
