<script setup lang="ts">
import { getComplianceIdentity } from '~/data/compliance'
import { COOKIE_CONSENT_STORAGE_KEY } from '~/utils/cookieConsent'

const identity = getComplianceIdentity()
const {
  isNoticeVisible,
  acceptAllCookies,
  rejectNonEssentialCookies,
  openManageModal,
} = useCookieConsent()
</script>

<template>
  <aside
    v-if="isNoticeVisible"
    class="cookie-notice"
    role="region"
    aria-label="Cookie and browser storage notice"
  >
    <div class="cf-container cookie-notice__inner">
      <div class="cookie-notice__copy">
        <p class="cookie-notice__title">Browser storage &amp; cookie notice</p>
        <p class="cookie-notice__text">
          {{ identity.appName }} currently sets no HTTP cookies. We use browser local
          storage (<code>{{ COOKIE_CONSENT_STORAGE_KEY }}</code>) strictly to save your
          consent preference locally until backend consent sync is available. Read our
          <NuxtLink to="/cookies">Cookie Policy</NuxtLink> and
          <NuxtLink to="/privacy">Privacy Policy</NuxtLink>.
        </p>
      </div>

      <div class="cookie-notice__actions">
        <CfButton variant="outline" size="sm" @click="openManageModal">
          Manage cookies
        </CfButton>
        <CfButton variant="outline" size="sm" @click="rejectNonEssentialCookies">
          Essential only
        </CfButton>
        <CfButton variant="primary" size="sm" @click="acceptAllCookies">
          Accept all
        </CfButton>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.cookie-notice {
  position: fixed;
  left: var(--cf-space-4);
  right: var(--cf-space-4);
  bottom: var(--cf-space-4);
  z-index: var(--cf-z-banner);
  background-color: var(--cf-color-surface);
  border: 1px solid var(--cf-color-border-strong);
  border-radius: var(--cf-radius-lg);
  box-shadow: var(--cf-shadow-md);
  padding: var(--cf-space-4);
}

.cookie-notice__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--cf-space-4);
  padding-inline: 0;
}

.cookie-notice__copy {
  flex: 1 1 20rem;
}

.cookie-notice__title {
  margin: 0 0 var(--cf-space-1);
  font-size: var(--cf-text-sm);
  font-weight: var(--cf-weight-bold);
  color: var(--cf-color-text);
}

.cookie-notice__text {
  margin: 0;
  font-size: var(--cf-text-sm);
  color: var(--cf-color-text-muted);
}

.cookie-notice__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--cf-space-2);
}
</style>
