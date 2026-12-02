export const COOKIE_CONSENT_STORAGE_KEY = 'akadi.cookie_consent.v1'
export const COOKIE_CONSENT_VERSION = '2026-12-02.1'

export type CookieConsentDecision = 'accepted' | 'rejected' | 'custom'

export interface CookieConsentCategories {
  necessary: true
  preferences: boolean
  analytics: boolean
}

export interface CookieConsentRecord extends CookieConsentCategories {
  decision: CookieConsentDecision
  noticeDismissed: boolean
  version: string
  updatedAt: string
}

export interface CookieConsentInput {
  preferences: boolean
  analytics: boolean
  decision: CookieConsentDecision
  noticeDismissed?: boolean
}

export interface CookieConsentTablePayload {
  consent_uuid: string
  student_uuid: string | null
  necessary: true
  preferences: boolean
  analytics: boolean
  decision: CookieConsentDecision
  policy_version: string
  created_at: string
  updated_at: string
}

function getBrowserStorage(explicitStorage?: Storage): Storage | null {
  if (explicitStorage) {
    return explicitStorage
  }
  if (typeof window === 'undefined') {
    return null
  }
  try {
    return window.localStorage
  } catch {
    return null
  }
}

export function isValidConsentRecord(value: unknown): value is CookieConsentRecord {
  if (!value || typeof value !== 'object') {
    return false
  }
  const candidate = value as Record<string, unknown>
  return (
    candidate.necessary === true &&
    typeof candidate.preferences === 'boolean' &&
    typeof candidate.analytics === 'boolean' &&
    (candidate.decision === 'accepted' ||
      candidate.decision === 'rejected' ||
      candidate.decision === 'custom') &&
    typeof candidate.noticeDismissed === 'boolean' &&
    typeof candidate.version === 'string' &&
    typeof candidate.updatedAt === 'string'
  )
}

export function readCookieConsent(explicitStorage?: Storage): CookieConsentRecord | null {
  const storage = getBrowserStorage(explicitStorage)
  if (!storage) {
    return null
  }
  try {
    const raw = storage.getItem(COOKIE_CONSENT_STORAGE_KEY)
    if (!raw) {
      return null
    }
    const parsed: unknown = JSON.parse(raw)
    return isValidConsentRecord(parsed) ? parsed : null
  } catch {
    return null
  }
}

/**
 * Maps a browser consent record to the planned `cookie_consent` server table shape
 * following Copper Finch UUID-native schema conventions.
 */
export function toCookieConsentTablePayload(
  record: CookieConsentRecord,
  studentUuid: string | null = null,
  consentUuid?: string,
): CookieConsentTablePayload {
  const generatedUuid =
    consentUuid ||
    (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : '00000000-0000-4000-8000-000000000000')

  return {
    consent_uuid: generatedUuid,
    student_uuid: studentUuid,
    necessary: true,
    preferences: record.preferences,
    analytics: record.analytics,
    decision: record.decision,
    policy_version: record.version,
    created_at: record.updatedAt,
    updated_at: record.updatedAt,
  }
}

/**
 * Single persistence boundary for cookie consent choices.
 * Currently stores the preference only in browser localStorage because the backend
 * `cookie_consent` endpoint/table is not available yet. When the backend is ready,
 * extend only this function to persist `toCookieConsentTablePayload(record)`.
 */
export async function saveCookieConsent(
  input: CookieConsentInput,
  options: { storage?: Storage; now?: Date } = {},
): Promise<CookieConsentRecord> {
  const timestamp = (options.now ?? new Date()).toISOString()
  const record: CookieConsentRecord = {
    necessary: true,
    preferences: Boolean(input.preferences),
    analytics: Boolean(input.analytics),
    decision: input.decision,
    noticeDismissed: input.noticeDismissed ?? true,
    version: COOKIE_CONSENT_VERSION,
    updatedAt: timestamp,
  }

  const storage = getBrowserStorage(options.storage)
  if (storage) {
    try {
      storage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(record))
    } catch {
      // Ignore storage quota or private-browsing write errors; UI keeps in-memory state.
    }
  }

  return record
}

export function clearCookieConsent(explicitStorage?: Storage): void {
  const storage = getBrowserStorage(explicitStorage)
  if (!storage) {
    return
  }
  try {
    storage.removeItem(COOKIE_CONSENT_STORAGE_KEY)
  } catch {
    // Ignore restricted storage errors.
  }
}
