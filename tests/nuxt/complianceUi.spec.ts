// @vitest-environment nuxt
import { beforeEach, describe, expect, it } from 'vitest'
import { flushPromises } from '@vue/test-utils'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import App from '../../app/app.vue'
import SiteHeader from '../../app/components/SiteHeader.vue'
import SiteFooter from '../../app/components/SiteFooter.vue'
import CookieNotice from '../../app/components/CookieNotice.vue'
import ManageCookiesModal from '../../app/components/ManageCookiesModal.vue'
import PrivacyPage from '../../app/pages/privacy.vue'
import TermsPage from '../../app/pages/terms.vue'
import CookiesPage from '../../app/pages/cookies.vue'
import DataDeletionPage from '../../app/pages/data-deletion.vue'
import AboutPage from '../../app/pages/about.vue'
import ContactPage from '../../app/pages/contact.vue'
import {
  COOKIE_CONSENT_STORAGE_KEY,
  clearCookieConsent,
  readCookieConsent,
} from '../../app/utils/cookieConsent'

describe('Compliance UI and cookie consent flows', () => {
  beforeEach(() => {
    clearCookieConsent()
    const { consent, isHydrated, isManageModalOpen } = useCookieConsent()
    consent.value = null
    isHydrated.value = false
    isManageModalOpen.value = false
  })

  it('renders product icon and name linking home in SiteHeader', async () => {
    const wrapper = await mountSuspended(SiteHeader)
    const brandLink = wrapper.find('.site-header__brand')
    expect(brandLink.exists()).toBe(true)
    expect(brandLink.attributes('href')).toBe('/')
    expect(brandLink.find('svg').exists()).toBe(true)
    expect(brandLink.text()).toContain('Akadi: Student Hub')
  })

  it('renders compliance links, copyright, and Manage Cookies trigger in SiteFooter', async () => {
    const wrapper = await mountSuspended(SiteFooter)
    expect(wrapper.text()).toContain('All rights reserved')

    const hrefs = wrapper.findAll('a').map((link) => link.attributes('href'))
    expect(hrefs).toEqual(['/privacy', '/terms', '/cookies', '/data-deletion'])

    const { isManageModalOpen } = useCookieConsent()
    expect(isManageModalOpen.value).toBe(false)
    await wrapper.find('.site-footer__cookie-btn').trigger('click')
    expect(isManageModalOpen.value).toBe(true)
  })

  it('renders About and Contact pages and prepares a copyable, unsent contact draft', async () => {
    const about = await mountSuspended(AboutPage)
    expect(about.text()).toContain('About Akadi')
    expect(about.text()).toContain('Meet the Developers')
    expect(about.text()).toContain('not yet expose the full academic workspace')

    const contact = await mountSuspended(ContactPage)
    await contact.find('#name').setValue('Test Student')
    await contact.find('#email').setValue('student@example.com')
    await contact.find('#topic').setValue('Technical issue')
    await contact.find('#message').setValue('The page did not load.')
    await contact.find('form').trigger('submit')
    await flushPromises()

    expect(contact.text()).toContain('does not send the message to Akadi')
    expect(contact.find('[role="status"]').text()).toMatch(/clipboard|copied/i)
    expect((contact.find('#prepared-message').element as HTMLTextAreaElement).value).toContain(
      'Name: Test Student',
    )
    expect((contact.find('#prepared-message').element as HTMLTextAreaElement).value).toContain(
      'The page did not load.',
    )
  })

  it('shows one-time CookieNotice until choice is saved in browser storage', async () => {
    const { initCookieConsent } = useCookieConsent()
    initCookieConsent()

    const wrapper = await mountSuspended(CookieNotice)
    expect(wrapper.find('.cookie-notice').exists()).toBe(true)
    expect(wrapper.text()).toContain(COOKIE_CONSENT_STORAGE_KEY)

    const acceptBtn = wrapper
      .findAll('button')
      .find((btn) => btn.text().includes('Accept all'))
    expect(acceptBtn).toBeDefined()
    await acceptBtn!.trigger('click')

    expect(wrapper.find('.cookie-notice').exists()).toBe(false)
    const saved = readCookieConsent()
    expect(saved).not.toBeNull()
    expect(saved?.decision).toBe('accepted')
    expect(saved?.preferences).toBe(true)
    expect(saved?.analytics).toBe(true)
  })

  it('opens ManageCookiesModal from footer and saves custom toggles', async () => {
    const { initCookieConsent, openManageModal } = useCookieConsent()
    initCookieConsent()
    openManageModal()

    const wrapper = await mountSuspended(ManageCookiesModal)
    expect(wrapper.find('[role="dialog"]').exists()).toBe(true)

    const necessaryToggle = wrapper.find('#cookie-toggle-necessary')
    const preferencesToggle = wrapper.find('#cookie-toggle-preferences')
    const analyticsToggle = wrapper.find('#cookie-toggle-analytics')

    expect((necessaryToggle.element as HTMLInputElement).disabled).toBe(true)
    expect((necessaryToggle.element as HTMLInputElement).checked).toBe(true)

    await preferencesToggle.setValue(true)
    await analyticsToggle.setValue(false)

    const saveBtn = wrapper
      .findAll('button')
      .find((btn) => btn.text().includes('Save preferences'))
    expect(saveBtn).toBeDefined()
    await saveBtn!.trigger('click')

    const saved = readCookieConsent()
    expect(saved?.decision).toBe('custom')
    expect(saved?.preferences).toBe(true)
    expect(saved?.analytics).toBe(false)
  })

  it('renders Privacy, Terms, Cookies, and Data Deletion pages with grounded disclosures', async () => {
    const privacy = await mountSuspended(PrivacyPage)
    expect(privacy.text()).toContain(COOKIE_CONSENT_STORAGE_KEY)
    expect(privacy.text()).toContain('student_profiles')
    expect(privacy.text()).toContain('Vercel Inc.')
    expect(privacy.text()).toContain('Supabase Inc.')
    expect(privacy.text()).toContain(
      'it does not mean every feature is available through this website',
    )
    expect(privacy.text()).toContain('13. Contact and Complaints')
    expect(privacy.text()).toContain('does not send the draft to Akadi')

    const terms = await mountSuspended(TermsPage)
    expect(terms.text()).toContain('planning estimates')
    expect(terms.text()).toContain('1.00–5.00')
    expect(terms.text()).toContain('11. Governing Law and Disputes')

    const cookies = await mountSuspended(CookiesPage)
    expect(cookies.text()).toContain('cookie_consent')
    expect(cookies.text()).toContain(COOKIE_CONSENT_STORAGE_KEY)
    expect(cookies.text()).toContain('9. Contact')
    expect(cookies.text()).toContain('inactive regardless of the choice saved')

    const deletion = await mountSuspended(DataDeletionPage)
    expect(deletion.text()).toContain('delete_auth_user_data()')
    const mailtoLink = deletion.find('a.cf-button[href^="mailto:"]')
    expect(mailtoLink.exists()).toBe(true)
    expect(mailtoLink.text()).toContain('Request Data Deletion via Email')
    expect(mailtoLink.attributes('href')).toContain(
      'subject=Account%20and%20Data%20Deletion%20Request',
    )
  })

  it('renders shared header and footer on the root app shell without signing in', async () => {
    const wrapper = await mountSuspended(App, {
      route: '/privacy',
    })
    expect(wrapper.find('.site-header').exists()).toBe(true)
    expect(wrapper.find('.site-footer').exists()).toBe(true)
    expect(wrapper.find('.compliance-layout').exists()).toBe(true)
    expect(wrapper.find('.doc-brand img').attributes('src')).toBe('/img/logo-dark.png')
    expect(wrapper.find('.doc-head nav').text()).toContain('Features')
    const siteLinks = wrapper.find('.doc-links').findAll('a')
    expect(siteLinks.map((link) => link.attributes('href'))).toContain('/about')
    expect(siteLinks.map((link) => link.attributes('href'))).toContain('/contact')

    await wrapper.find('.doc-cookie-btn').trigger('click')
    expect(wrapper.find('[role="dialog"]').exists()).toBe(true)
    expect(wrapper.text()).toContain('Privacy Policy')
  })
})
