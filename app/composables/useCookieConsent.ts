import { computed } from 'vue'
import {
  readCookieConsent,
  saveCookieConsent,
  type CookieConsentRecord,
} from '~/utils/cookieConsent'

export function useCookieConsent() {
  const consent = useState<CookieConsentRecord | null>('cf-cookie-consent', () => null)
  const isHydrated = useState<boolean>('cf-cookie-hydrated', () => false)
  const isManageModalOpen = useState<boolean>('cf-cookie-modal-open', () => false)

  const isNoticeVisible = computed(
    () => isHydrated.value && !consent.value?.noticeDismissed,
  )

  function initCookieConsent() {
    if (import.meta.server) {
      return
    }
    consent.value = readCookieConsent()
    isHydrated.value = true
  }

  async function acceptAllCookies() {
    consent.value = await saveCookieConsent({
      preferences: true,
      analytics: true,
      decision: 'accepted',
      noticeDismissed: true,
    })
    isManageModalOpen.value = false
  }

  async function rejectNonEssentialCookies() {
    consent.value = await saveCookieConsent({
      preferences: false,
      analytics: false,
      decision: 'rejected',
      noticeDismissed: true,
    })
    isManageModalOpen.value = false
  }

  async function saveCustomCookiePreferences(prefs: {
    preferences: boolean
    analytics: boolean
  }) {
    consent.value = await saveCookieConsent({
      preferences: prefs.preferences,
      analytics: prefs.analytics,
      decision: 'custom',
      noticeDismissed: true,
    })
    isManageModalOpen.value = false
  }

  function openManageModal() {
    isManageModalOpen.value = true
  }

  function closeManageModal() {
    isManageModalOpen.value = false
  }

  return {
    consent,
    isHydrated,
    isNoticeVisible,
    isManageModalOpen,
    initCookieConsent,
    acceptAllCookies,
    rejectNonEssentialCookies,
    saveCustomCookiePreferences,
    openManageModal,
    closeManageModal,
  }
}
