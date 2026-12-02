<script setup lang="ts">
import { COMPLIANCE_NAV_LINKS, getComplianceIdentity } from '~/data/compliance'

const identity = getComplianceIdentity()
</script>

<template>
  <header class="site-header">
    <div class="cf-container site-header__inner">
      <NuxtLink to="/" class="site-header__brand">
        <span class="site-header__logo" aria-hidden="true">
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="32" height="32" rx="8" fill="currentColor" />
            <path
              d="M9 21.5C11.5 16.5 15.5 12 23 10.5C21.5 16.5 17 20.5 11.5 22L9 24"
              stroke="#FFFFFF"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <circle cx="19.5" cy="13.5" r="1.5" fill="#FFFFFF" />
          </svg>
        </span>
        <span class="site-header__brand-text">
          <span class="site-header__name">{{ identity.appName }}</span>
          <span class="site-header__code">{{ identity.projectCodeName }}</span>
        </span>
      </NuxtLink>

      <nav class="site-header__nav" aria-label="Primary navigation">
        <NuxtLink to="/" class="site-header__link">Home</NuxtLink>
        <NuxtLink
          v-for="link in COMPLIANCE_NAV_LINKS"
          :key="link.to"
          :to="link.to"
          class="site-header__link"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: var(--cf-z-header);
  background-color: var(--cf-color-surface);
  border-bottom: 1px solid var(--cf-color-border);
  box-shadow: var(--cf-shadow-sm);
}

.site-header__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--cf-space-4);
  min-height: 4rem;
  padding-block: var(--cf-space-3);
}

.site-header__brand {
  display: inline-flex;
  align-items: center;
  gap: var(--cf-space-3);
  text-decoration: none;
  color: var(--cf-color-text);
}

.site-header__brand:hover {
  color: var(--cf-color-accent);
}

.site-header__logo {
  display: inline-flex;
  color: var(--cf-color-accent);
  flex-shrink: 0;
}

.site-header__brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.site-header__name {
  font-size: var(--cf-text-base);
  font-weight: var(--cf-weight-bold);
}

.site-header__code {
  font-size: var(--cf-text-xs);
  color: var(--cf-color-text-muted);
}

.site-header__nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--cf-space-1);
}

.site-header__link {
  padding: var(--cf-space-2) var(--cf-space-3);
  border-radius: var(--cf-radius-md);
  font-size: var(--cf-text-sm);
  font-weight: var(--cf-weight-medium);
  color: var(--cf-color-text);
  text-decoration: none;
  transition: background-color var(--cf-transition-fast), color var(--cf-transition-fast);
}

.site-header__link:hover {
  background-color: var(--cf-color-surface-subtle);
  color: var(--cf-color-accent);
}

.site-header__link.router-link-active {
  background-color: var(--cf-color-accent-soft);
  color: var(--cf-color-accent-ink);
  font-weight: var(--cf-weight-semibold);
}
</style>
