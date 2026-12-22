<script setup lang="ts">
import {
  ABSENT_THIRD_PARTIES_STATEMENT,
  BROWSER_STORAGE_INVENTORY,
  COOKIE_CATEGORIES,
  getComplianceIdentity,
} from '~/data/compliance'
import { COOKIE_CONSENT_STORAGE_KEY } from '~/utils/cookieConsent'
import { THEME_PREFERENCE_STORAGE_KEY } from '~/utils/themePreference'

definePageMeta({
  layout: 'compliance',
})

const identity = getComplianceIdentity()
const { consent, openManageModal } = useCookieConsent()

useHead({
  title: 'Cookie & Browser Storage Policy',
})
</script>

<template>
  <div>
    <CfBadge tone="accent">Effective {{ identity.effectiveDate }}</CfBadge>
    <h1>Cookie &amp; Browser Storage Policy</h1>
    <p>
      This page describes every HTTP cookie and browser storage key used or planned by
      <strong>{{ identity.appName }}</strong> (<code>{{ identity.appUrl }}</code>).
    </p>

    <CfCard subtle>
      <template #header>
        <h2 class="cookies-card__heading">Your current consent preference</h2>
      </template>
      <p v-if="consent">
        Decision: <strong>{{ consent.decision }}</strong> &middot; Preferences:
        <strong>{{ consent.preferences ? 'Allowed' : 'Off' }}</strong> &middot; Aggregate
        metrics: <strong>{{ consent.analytics ? 'Allowed' : 'Off' }}</strong> (saved locally
        on {{ consent.updatedAt }}).
      </p>
      <p v-else>
        You have not saved a cookie or storage preference in this browser yet.
      </p>
      <template #footer>
        <CfButton variant="primary" size="sm" @click="openManageModal">
          Manage Cookies
        </CfButton>
      </template>
    </CfCard>

    <h2>1. Browser Storage Inventory</h2>
    <p>
      <code>copper-finch-web</code> currently sets <strong>zero HTTP cookies</strong>.
      Consent is stored in <code>localStorage</code> under
      <code>{{ COOKIE_CONSENT_STORAGE_KEY }}</code>. Your light or dark theme is stored under
      <code>{{ THEME_PREFERENCE_STORAGE_KEY }}</code> only when you allow Preferences
      storage; opting out removes that saved choice. Guest academic storage and session
      tokens are planned in specifications.
    </p>

    <div class="cf-table-wrap">
      <table class="cf-table">
        <thead>
          <tr>
            <th>Key / Storage</th>
            <th>Mechanism &amp; Category</th>
            <th>Status</th>
            <th>Purpose &amp; Retention</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in BROWSER_STORAGE_INVENTORY" :key="item.key">
            <td><code>{{ item.key }}</code></td>
            <td>{{ item.mechanism }} &middot; {{ item.category }}</td>
            <td>
              <CfBadge :tone="item.status === 'Active now' ? 'success' : 'warning'">
                {{ item.status }}
              </CfBadge>
            </td>
            <td>
              <p>{{ item.purpose }}</p>
              <p><small>{{ item.retention }}</small></p>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2>2. Consent Categories</h2>
    <ul>
      <li v-for="category in COOKIE_CATEGORIES" :key="category.id">
        <strong>{{ category.title }} ({{ category.statusLabel }}):</strong>
        {{ category.description }}
      </li>
    </ul>

    <h2>3. How Consent Is Stored Today &amp; Future Backend Sync</h2>
    <p>
      Because the backend <code>cookie_consent</code> table and endpoint are not yet
      deployed, your choice is stored exclusively in your browser under
      <code>{{ COOKIE_CONSENT_STORAGE_KEY }}</code> via a single persistence function
      (<code>saveCookieConsent</code>). Once backend persistence is added, that function
      will also sync your preference to the <code>cookie_consent</code> table.
    </p>

    <h2>4. Third-Party Cookies</h2>
    <p>{{ ABSENT_THIRD_PARTIES_STATEMENT }}</p>

    <h2>5. Contact</h2>
    <p>
      Questions about cookies or local storage can be sent to
      <a :href="`mailto:${identity.contactEmail}`">{{ identity.contactEmail }}</a> or
      prepared through the <NuxtLink to="/contact">contact page</NuxtLink>.
    </p>
  </div>
</template>

<style scoped>
.cookies-card__heading {
  margin: 0;
  font-size: var(--cf-text-lg);
  border-top: none;
  padding-top: 0;
}
</style>
