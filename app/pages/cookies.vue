<script setup lang="ts">
import {
  ABSENT_THIRD_PARTIES_STATEMENT,
  BROWSER_STORAGE_INVENTORY,
  COOKIE_CATEGORIES,
  THIRD_PARTIES_INVENTORY,
  getComplianceIdentity,
} from '~/data/compliance'
import { COOKIE_CONSENT_STORAGE_KEY } from '~/utils/cookieConsent'
import { THEME_PREFERENCE_STORAGE_KEY } from '~/utils/themePreference'

definePageMeta({ layout: 'compliance' })

const identity = getComplianceIdentity()
const { consent, openManageModal } = useCookieConsent()

useHead({ title: 'Cookies Policy' })
</script>

<template>
  <div>
    <span class="eyebrow">Website preferences</span>
    <h1>Cookies Policy</h1>
    <p class="lead">
      How Akadi uses cookies and similar technologies, including browser storage.
    </p>
    <p>Effective {{ identity.effectiveDate }}</p>

    <CfCard subtle>
      <template #header>
        <h2 class="cookies-card__heading">Your current preference</h2>
      </template>
      <p v-if="consent">
        Decision: <strong>{{ consent.decision }}</strong> · Preferences:
        <strong>{{ consent.preferences ? 'Allowed' : 'Off' }}</strong> · Aggregate metrics:
        <strong>{{ consent.analytics ? 'Allowed' : 'Off' }}</strong>.
      </p>
      <p v-else>No cookie or storage preference has been saved in this browser.</p>
      <template #footer>
        <CfButton variant="primary" size="sm" @click="openManageModal">
          Manage Preferences
        </CfButton>
      </template>
    </CfCard>

    <h2>1. What Are Cookies and Similar Technologies?</h2>
    <p>
      Cookies are values a website can store in a browser and send with later requests.
      Similar technologies include browser storage such as <code>localStorage</code>.
      They are different mechanisms; Akadi currently uses browser storage for its consent
      preference and optional theme, and sets zero HTTP cookies.
    </p>

    <h2>2. How Akadi Uses These Technologies</h2>
    <p>
      The current website storage inventory is below. It distinguishes active storage from
      features that are only described in specifications.
    </p>
    <div class="cf-table-wrap">
      <table class="cf-table">
        <thead>
          <tr>
            <th>Key / mechanism</th>
            <th>Category and status</th>
            <th>Purpose and retention</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in BROWSER_STORAGE_INVENTORY" :key="item.key">
            <td><code>{{ item.key }}</code></td>
            <td>{{ item.category }} · {{ item.status }}</td>
            <td>
              <p>{{ item.purpose }}</p>
              <p><small>{{ item.retention }}</small></p>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3>A. Necessary storage</h3>
    <p>
      The consent choice is saved in <code>localStorage</code> as
      <code>{{ COOKIE_CONSENT_STORAGE_KEY }}</code>. It is required for remembering the
      preference made through the consent interface; it is not an HTTP cookie.
    </p>
    <h3>B. Functional preferences</h3>
    <p>
      When Preferences storage is allowed, the selected light or dark theme is saved in
      <code>{{ THEME_PREFERENCE_STORAGE_KEY }}</code>. Opting out removes the saved theme.
    </p>
    <h3>C. Analytics and performance technologies</h3>
    <p>
      The consent interface includes an optional aggregate-analytics category, but the
      category is inactive and no behavioral analytics SDK is installed or called by the
      web or API code.
    </p>
    <h3>D. Advertising and marketing technologies</h3>
    <p>
      No advertising or behavioral-marketing cookie or SDK is identified in the current web
      and API code. This page does not describe any planned tracker as active.
    </p>

    <h2>3. Guest and Registered Users</h2>
    <p>
      Guest academic-record storage and browser authentication storage are marked as
      planned, not active, in the inventory. This website does not currently provide
      account sign-up, sign-in, or academic-record synchronization. The API specifications
      describe future or API-backed capabilities; they do not change the active browser
      storage inventory above.
    </p>

    <h2>4. Consent and Preference Controls</h2>
    <p>
      The consent interface records your necessary, preferences, and analytics choices.
      Necessary storage cannot be turned off in the interface; preferences and analytics
      can be selected. Analytics is currently inactive regardless of the choice saved.
      Consent version and behavior are controlled by the website's cookie-consent code.
    </p>
    <ul>
      <li v-for="category in COOKIE_CATEGORIES" :key="category.id">
        <strong>{{ category.title }} ({{ category.statusLabel }}):</strong>
        {{ category.description }}
      </li>
    </ul>

    <h2>5. Third-Party Services</h2>
    <p>
      Providers configured in deployment, API code, or project specifications are listed
      below with their documented role and status. This is not a claim that every
      provider-backed feature is currently exposed on this website.
    </p>
    <div class="cf-table-wrap">
      <table class="cf-table">
        <thead>
          <tr>
            <th>Provider</th>
            <th>Role and status</th>
            <th>Documented data flow</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="provider in THIRD_PARTIES_INVENTORY" :key="provider.name">
            <td><strong>{{ provider.name }}</strong></td>
            <td>{{ provider.role }} · {{ provider.status }}</td>
            <td>
              <p>{{ provider.dataShared }}</p>
              <p><small>Basis: {{ provider.reference }}</small></p>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>{{ ABSENT_THIRD_PARTIES_STATEMENT }}</p>

    <h2>6. Managing Your Preferences</h2>
    <p>
      Use the control below to reopen the preference interface. You can also use your
      browser's site-data settings to remove saved local storage. Clearing site data removes
      the saved consent choice and any saved theme preference.
    </p>
    <CfButton variant="primary" size="sm" @click="openManageModal">
      Manage Preferences
    </CfButton>

    <h2>7. Retention</h2>
    <p>
      Browser storage remains according to the purpose and retention shown in the inventory.
      Consent remains until site data is cleared; the saved theme is removed when you opt
      out of Preferences storage. The website sets no session or persistent HTTP cookies.
    </p>

    <h2>8. Changes to This Policy</h2>
    <p>
      The effective date is supplied by the public compliance configuration. We update this
      inventory when the website's storage keys, categories, or technology providers change.
    </p>

    <h2>9. Contact</h2>
    <p>
      For questions about cookies and browser storage, contact
      <a :href="`mailto:${identity.contactEmail}`">{{ identity.contactEmail }}</a> or use the
      <NuxtLink to="/contact">contact page</NuxtLink> to prepare an email draft.
    </p>
    <p>See the <NuxtLink to="/privacy">Privacy Policy</NuxtLink> for related disclosures.</p>
  </div>
</template>

<style scoped>
.cookies-card__heading {
  margin: 0;
  font-size: var(--cf-text-lg);
  border-top: 0;
  padding-top: 0;
}
</style>
