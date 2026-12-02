<script setup lang="ts">
import { COMPLIANCE_NAV_LINKS, getComplianceIdentity } from '~/data/compliance'

const identity = getComplianceIdentity()
const { openManageModal } = useCookieConsent()
const copyrightYear = 2026
</script>

<template>
  <footer class="site-footer">
    <div class="cf-container site-footer__inner">
      <div class="site-footer__identity">
        <p class="site-footer__title">
          {{ identity.appName }}
          <span class="site-footer__tag">({{ identity.projectCodeName }})</span>
        </p>
        <p class="site-footer__copyright">
          &copy; {{ copyrightYear }} {{ identity.companyName }}. All rights reserved.
        </p>
      </div>

      <nav class="site-footer__links" aria-label="Compliance and legal links">
        <NuxtLink
          v-for="link in COMPLIANCE_NAV_LINKS"
          :key="link.to"
          :to="link.to"
          class="site-footer__link"
        >
          {{ link.label }}
        </NuxtLink>
        <button
          type="button"
          class="site-footer__cookie-btn"
          @click="openManageModal"
        >
          Manage Cookies
        </button>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: auto;
  border-top: 1px solid var(--cf-color-border);
  background-color: var(--cf-color-surface);
  padding-block: var(--cf-space-8);
}

.site-footer__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--cf-space-4) var(--cf-space-8);
}

.site-footer__title {
  margin: 0 0 var(--cf-space-1);
  font-size: var(--cf-text-sm);
  font-weight: var(--cf-weight-semibold);
  color: var(--cf-color-text);
}

.site-footer__tag {
  font-weight: var(--cf-weight-regular);
  color: var(--cf-color-text-muted);
}

.site-footer__copyright {
  margin: 0;
  font-size: var(--cf-text-xs);
  color: var(--cf-color-text-muted);
}

.site-footer__links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--cf-space-4);
}

.site-footer__link {
  font-size: var(--cf-text-sm);
  font-weight: var(--cf-weight-medium);
  color: var(--cf-color-secondary);
  text-decoration: none;
}

.site-footer__link:hover {
  text-decoration: underline;
}

.site-footer__cookie-btn {
  appearance: none;
  background-color: var(--cf-color-surface-subtle);
  color: var(--cf-color-text);
  border: 1px solid var(--cf-color-border-strong);
  border-radius: var(--cf-radius-md);
  padding: var(--cf-space-2) var(--cf-space-3);
  font-family: var(--cf-font-sans);
  font-size: var(--cf-text-sm);
  font-weight: var(--cf-weight-semibold);
  cursor: pointer;
  transition: background-color var(--cf-transition-fast);
}

.site-footer__cookie-btn:hover {
  background-color: var(--cf-color-surface-hover);
}
</style>
