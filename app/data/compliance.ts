import {
  COOKIE_CONSENT_STORAGE_KEY,
  COOKIE_CONSENT_VERSION,
} from '~/utils/cookieConsent'
import { THEME_PREFERENCE_STORAGE_KEY } from '~/utils/themePreference'

export interface BrowserStorageItem {
  key: string
  mechanism: 'localStorage' | 'IndexedDB' | 'HTTP Cookie' | 'Session / Bearer'
  category: 'Strictly Necessary' | 'Preferences' | 'Analytics' | 'Guest Workspace'
  status: 'Active now' | 'Planned (not yet active)'
  purpose: string
  retention: string
}

export interface ServerRecordItem {
  tableOrSource: string
  status: 'Schema & API defined' | 'Planned' | 'Platform runtime'
  dataRecorded: string
  purpose: string
  deletionBehavior: string
}

export interface ThirdPartyProcessor {
  name: string
  role: string
  status: 'Configured in deployment/API' | 'Planned'
  dataShared: string
  reference: string
}

export interface CookieCategoryInfo {
  id: 'necessary' | 'preferences' | 'analytics'
  title: string
  locked: boolean
  statusLabel: string
  description: string
}

export interface AppComplianceIdentity {
  appName: string
  appUrl: string
  contactEmail: string
  effectiveDate: string
  companyName: string
  projectCodeName: string
  policyVersion: string
}

export const COMPLIANCE_NAV_LINKS = [
  { label: 'Privacy', to: '/privacy' },
  { label: 'Terms', to: '/terms' },
  { label: 'Cookies', to: '/cookies' },
  { label: 'Data Deletion', to: '/data-deletion' },
] as const

export const BROWSER_STORAGE_INVENTORY: BrowserStorageItem[] = [
  {
    key: COOKIE_CONSENT_STORAGE_KEY,
    mechanism: 'localStorage',
    category: 'Strictly Necessary',
    status: 'Active now',
    purpose:
      'Stores your cookie notice dismissal and category preferences (necessary, preferences, analytics, decision, policy version, and timestamp) locally until the backend cookie_consent table is available.',
    retention: 'Persists in your browser until you clear site data.',
  },
  {
    key: THEME_PREFERENCE_STORAGE_KEY,
    mechanism: 'localStorage',
    category: 'Preferences',
    status: 'Active now',
    purpose:
      'Stores your selected light or dark theme only when you allow Preferences storage. The saved choice is removed when you opt out.',
    retention: 'Persists in your browser until you opt out or clear site data.',
  },
  {
    key: 'Guest academic workspace (IndexedDB / local store)',
    mechanism: 'IndexedDB',
    category: 'Guest Workspace',
    status: 'Planned (not yet active)',
    purpose:
      'Specified in business-logic-v1.1 and db-design-choices to store guest-mode terms, subjects, grades, target grade plans, work items, and focus sessions locally without requiring an account.',
    retention:
      'Device-only until you clear browser storage, delete records, or migrate to an account.',
  },
  {
    key: 'Student authentication session / bearer token',
    mechanism: 'Session / Bearer',
    category: 'Strictly Necessary',
    status: 'Planned (not yet active)',
    purpose:
      'copper-finch-api authenticates protected sync routes via Authorization: Bearer tokens (currently development stub tokens). No browser auth storage key is written by copper-finch-web yet.',
    retention: 'Cleared on sign-out or session expiration once sign-in is implemented.',
  },
  {
    key: 'First-party HTTP cookies',
    mechanism: 'HTTP Cookie',
    category: 'Strictly Necessary',
    status: 'Active now',
    purpose:
      'None. copper-finch-web does not currently set any first-party or third-party HTTP cookies.',
    retention: 'Not applicable (0 HTTP cookies set).',
  },
]

export const SERVER_RECORDS_INVENTORY: ServerRecordItem[] = [
  {
    tableOrSource: 'auth.users (Supabase Auth)',
    status: 'Schema & API defined',
    dataRecorded:
      'Account UUID and authentication credentials managed by Supabase when student registration and sign-in are enabled.',
    purpose: 'Identify authenticated students and isolate cloud-synced records per account.',
    deletionBehavior:
      'Deleting the auth.users row cascades to student_profiles and triggers delete_auth_user_data() for student_uuid-scoped tables.',
  },
  {
    tableOrSource: 'public.student_profiles',
    status: 'Schema & API defined',
    dataRecorded:
      'student_uuid, optional display_name, timezone (default Asia/Manila), Pomodoro work/break/long-break minute preferences, attribution and archive timestamps.',
    purpose: 'Store per-student profile and timer defaults.',
    deletionBehavior: 'Removed automatically via ON DELETE CASCADE from auth.users.',
  },
  {
    tableOrSource:
      'public.terms, public.subjects, public.subject_grades, public.target_grade_plans',
    status: 'Schema & API defined',
    dataRecorded:
      'Term names, dates, active/archived state, grading setup reference, subject names/codes/units, midterm and final grades, weights, INC/DRP status, and target-grade calculation basis.',
    purpose: 'Provide grade tracking, GWA calculation, and target-grade planning across devices.',
    deletionBehavior:
      'Soft-deleted during sync via archived_at; permanently deleted by delete_auth_user_data() on account deletion.',
  },
  {
    tableOrSource: 'public.work_items',
    status: 'Schema & API defined',
    dataRecorded:
      'Tasks, deadlines, exams, and quizzes (title, optional description, subject_uuid, due_date, due_at, status, completed_at).',
    purpose: 'Keep academic deadlines, exams, and quizzes organized.',
    deletionBehavior:
      'Soft-deleted via archived_at; permanently deleted by delete_auth_user_data() on account deletion.',
  },
  {
    tableOrSource: 'public.focus_sessions & public.focus_session_intervals',
    status: 'Schema & API defined',
    dataRecorded:
      'Pomodoro/stopwatch mode, state, current phase, configured durations, elapsed seconds, start/pause/end timestamps, and optional subject_uuid.',
    purpose: 'Keep study timer sessions accurate across resumes and synced devices.',
    deletionBehavior:
      'Soft-deleted via archived_at; permanently deleted by delete_auth_user_data() on account deletion.',
  },
  {
    tableOrSource: 'public.feedback_reports',
    status: 'Schema & API defined',
    dataRecorded:
      'category (feedback or bug), title, message, optional contact_email, optional student_uuid, and triage status.',
    purpose: 'Receive and triage user bug reports and product feedback.',
    deletionBehavior:
      'Rows with matching student_uuid are deleted by delete_auth_user_data(). Guest reports where student_uuid is NULL must be requested manually via the deletion contact email.',
  },
  {
    tableOrSource: 'public.cookie_consent',
    status: 'Planned',
    dataRecorded:
      'Planned consent record (consent_uuid, optional student_uuid, category flags, decision, policy_version, timestamps). Not yet present in db-schema/v1.0.0.sql.',
    purpose: 'Persist cookie and storage consent server-side once the backend endpoint is built.',
    deletionBehavior: 'To be defined in the forward migration that introduces the table.',
  },
  {
    tableOrSource: 'Server & edge operational logs (Vercel / Flask)',
    status: 'Platform runtime',
    dataRecorded:
      'Standard HTTP request metadata (IP address, request path, user agent, status code, timestamp) and sanitized error logs in copper-finch-api.',
    purpose: 'Operate hosting, enforce the 10-second Hobby timeout, and diagnose service failures.',
    deletionBehavior: 'Governed by Vercel platform log retention windows.',
  },
]

export const THIRD_PARTIES_INVENTORY: ThirdPartyProcessor[] = [
  {
    name: 'Vercel Inc.',
    role: 'Web & API hosting platform (Hobby plan)',
    status: 'Configured in deployment/API',
    dataShared:
      'HTTP request metadata (IP address, headers, URL, response status) when serving prerendered pages or invoking serverless functions (10-second timeout limit).',
    reference: 'copper-finch-web (Vercel Hobby) and copper-finch-api/vercel.json (@vercel/python).',
  },
  {
    name: 'Supabase Inc.',
    role: 'Managed PostgreSQL database & planned Authentication provider',
    status: 'Configured in deployment/API',
    dataShared:
      'Account credentials (when auth launches) and student-scoped academic, work-item, focus-session, and feedback records mediated by copper-finch-api.',
    reference: 'copper-finch-specs/Design/db-schema/v1.0.0.sql and copper-finch-api/logic/database.py.',
  },
]

export const ABSENT_THIRD_PARTIES_STATEMENT =
  'No advertising networks, third-party behavioral analytics SDKs, payment processors, external font CDNs, social login SDKs, or AI/LLM APIs are installed or called by copper-finch-web or copper-finch-api.'

export const COOKIE_CATEGORIES: CookieCategoryInfo[] = [
  {
    id: 'necessary',
    title: 'Strictly Necessary Storage',
    locked: true,
    statusLabel: 'Always active',
    description:
      `Required to remember your consent decision in ${COOKIE_CONSENT_STORAGE_KEY} and, when workspace features launch, keep guest academic data local to your browser.`,
  },
  {
    id: 'preferences',
    title: 'Preferences Storage',
    locked: false,
    statusLabel: 'Optional',
    description:
      `Allows the landing page to remember your light or dark theme in ${THEME_PREFERENCE_STORAGE_KEY}. The choice is stored only while this category is allowed.`,
  },
  {
    id: 'analytics',
    title: 'Aggregate Usage Metrics',
    locked: false,
    statusLabel: 'Optional (inactive)',
    description:
      'Reserved for future privacy-conscious aggregate product health counts described in business-logic-v1.1. Never used for ads, cross-site tracking, or reading individual grades.',
  },
]

export function getComplianceIdentity(): AppComplianceIdentity {
  const config = useRuntimeConfig()
  return {
    appName: String(config.public.appName || 'Akadi: Student Hub'),
    appUrl: String(config.public.appUrl || 'https://akadi-student-hub.vercel.app'),
    contactEmail: String(config.public.contactEmail || 'pjmmadijanon@gmail.com'),
    effectiveDate: String(config.public.effectiveDate || '2026-12-22'),
    companyName: String(config.public.companyName || 'Akadi'),
    projectCodeName: String(config.public.projectCodeName || 'Copper Finch'),
    policyVersion: COOKIE_CONSENT_VERSION,
  }
}

export function buildDeletionMailtoHref(identity: {
  appName: string
  appUrl: string
  contactEmail: string
}): string {
  const subject = `Account and Data Deletion Request — ${identity.appName}`
  const body = [
    `Hello ${identity.appName} Team,`,
    '',
    'I would like to request deletion of my account and/or associated server records.',
    '',
    `Application: ${identity.appName} (${identity.appUrl})`,
    'Account email or Student UUID (if applicable): [Enter your registered email or UUID]',
    'Guest feedback report contact email or title (if applicable): [Optional]',
    '',
    'Please confirm once deletion is complete or let me know if verification is needed.',
  ].join('\n')

  return `mailto:${identity.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
