import { beforeEach, describe, expect, it } from 'vitest'
import {
  COOKIE_CONSENT_STORAGE_KEY,
  COOKIE_CONSENT_VERSION,
  clearCookieConsent,
  readCookieConsent,
  saveCookieConsent,
  toCookieConsentTablePayload,
} from '../../app/utils/cookieConsent'

describe('cookieConsent storage boundary', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('returns null when no consent record is saved', () => {
    expect(readCookieConsent()).toBeNull()
  })

  it('persists consent choice to browser localStorage behind saveCookieConsent', async () => {
    const fixedNow = new Date('2026-12-02T12:00:00.000Z')
    const saved = await saveCookieConsent(
      {
        preferences: true,
        analytics: false,
        decision: 'custom',
      },
      { now: fixedNow },
    )

    expect(saved).toEqual({
      necessary: true,
      preferences: true,
      analytics: false,
      decision: 'custom',
      noticeDismissed: true,
      version: COOKIE_CONSENT_VERSION,
      updatedAt: '2026-12-02T12:00:00.000Z',
    })

    const raw = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY)
    expect(raw).not.toBeNull()
    expect(readCookieConsent()).toEqual(saved)
  })

  it('ignores malformed or invalid consent JSON safely', () => {
    window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, '{not-json')
    expect(readCookieConsent()).toBeNull()

    window.localStorage.setItem(
      COOKIE_CONSENT_STORAGE_KEY,
      JSON.stringify({ necessary: false, decision: 'accepted' }),
    )
    expect(readCookieConsent()).toBeNull()
  })

  it('formats a record for future cookie_consent table persistence', async () => {
    const fixedNow = new Date('2026-12-02T12:30:00.000Z')
    const saved = await saveCookieConsent(
      {
        preferences: true,
        analytics: true,
        decision: 'accepted',
      },
      { now: fixedNow },
    )

    const row = toCookieConsentTablePayload(
      saved,
      '00000000-0000-4000-8000-000000000001',
      '11111111-1111-4111-8111-111111111111',
    )

    expect(row).toEqual({
      consent_uuid: '11111111-1111-4111-8111-111111111111',
      student_uuid: '00000000-0000-4000-8000-000000000001',
      necessary: true,
      preferences: true,
      analytics: true,
      decision: 'accepted',
      policy_version: COOKIE_CONSENT_VERSION,
      created_at: '2026-12-02T12:30:00.000Z',
      updated_at: '2026-12-02T12:30:00.000Z',
    })
  })

  it('clears saved consent via clearCookieConsent', async () => {
    await saveCookieConsent({
      preferences: false,
      analytics: false,
      decision: 'rejected',
    })
    expect(readCookieConsent()).not.toBeNull()
    clearCookieConsent()
    expect(readCookieConsent()).toBeNull()
  })
})
