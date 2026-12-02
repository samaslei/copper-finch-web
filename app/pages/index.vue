<script setup lang="ts">
import { COMPLIANCE_NAV_LINKS, getComplianceIdentity } from '~/data/compliance'

const identity = getComplianceIdentity()
const { openManageModal } = useCookieConsent()

useHead({
  title: 'Overview',
})
</script>

<template>
  <div class="cf-container home-page">
    <section class="home-hero">
      <CfBadge tone="accent">Project {{ identity.projectCodeName }} &middot; MVP Compliance Portal</CfBadge>
      <h1 class="home-hero__title">{{ identity.appName }}</h1>
      <p class="home-hero__lead">
        A student-first academic hub for Philippine university grading (1.00&ndash;5.00 scale),
        deadlines, exams, and focused study. Start locally on your device without an account,
        or review how your data is handled before creating one.
      </p>

      <div class="home-hero__actions">
        <CfButton to="/privacy" variant="primary" size="lg">Read Privacy Policy</CfButton>
        <CfButton to="/data-deletion" variant="outline" size="lg">
          Data Deletion Options
        </CfButton>
        <CfButton variant="ghost" size="lg" @click="openManageModal">
          Manage Cookies
        </CfButton>
      </div>
    </section>

    <section class="home-grid" aria-label="Product and compliance highlights">
      <CfCard>
        <template #header>
          <CfBadge tone="info">Local-first design</CfBadge>
          <h2 class="home-card__title">Useful before sign-up</h2>
        </template>
        <p class="home-card__text">
          Core student workflows&mdash;terms, subjects, weighted midterm/final grades, INC/DRP
          rules, target-grade estimates, deadlines, and study timers&mdash;are designed to run
          locally on your device without mandatory registration.
        </p>
      </CfCard>

      <CfCard>
        <template #header>
          <CfBadge tone="warning">Planning estimates</CfBadge>
          <h2 class="home-card__title">Transparent calculations</h2>
        </template>
        <p class="home-card__text">
          Grade standings, GWA, and target-grade results show the inputs, weights, and scale
          used. Calculated outputs are planning estimates; your university&rsquo;s official
          records remain authoritative.
        </p>
      </CfCard>

      <CfCard>
        <template #header>
          <CfBadge tone="success">No ads or tracking SDKs</CfBadge>
          <h2 class="home-card__title">Minimal data collection</h2>
        </template>
        <p class="home-card__text">
          {{ identity.appName }} includes no advertising networks or third-party behavioral
          analytics. Consent choices stay in your browser until backend
          <code>cookie_consent</code> storage is added.
        </p>
      </CfCard>
    </section>

    <section class="home-links" aria-label="Compliance pages">
      <h2>Compliance &amp; Data Control Pages</h2>
      <p class="home-links__subtitle">
        All compliance documents are public and accessible without signing in.
      </p>
      <div class="home-links__grid">
        <CfCard
          v-for="link in COMPLIANCE_NAV_LINKS"
          :key="link.to"
          padding="compact"
          subtle
        >
          <h3 class="home-links__item-title">
            <NuxtLink :to="link.to">{{ link.label }}</NuxtLink>
          </h3>
          <p class="home-links__item-path"><code>{{ link.to }}</code></p>
        </CfCard>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-page {
  display: flex;
  flex-direction: column;
  gap: var(--cf-space-12);
}

.home-hero {
  max-width: var(--cf-prose-max);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--cf-space-4);
}

.home-hero__title {
  font-size: var(--cf-text-4xl);
  margin: 0;
}

.home-hero__lead {
  font-size: var(--cf-text-lg);
  color: var(--cf-color-text-muted);
  margin: 0;
}

.home-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--cf-space-3);
  margin-top: var(--cf-space-2);
}

.home-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  gap: var(--cf-space-6);
}

.home-card__title {
  margin: var(--cf-space-3) 0 0;
  font-size: var(--cf-text-xl);
}

.home-card__text {
  margin: 0;
  font-size: var(--cf-text-sm);
  color: var(--cf-color-text-muted);
}

.home-links__subtitle {
  color: var(--cf-color-text-muted);
  margin-bottom: var(--cf-space-6);
}

.home-links__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
  gap: var(--cf-space-4);
}

.home-links__item-title {
  margin: 0 0 var(--cf-space-1);
  font-size: var(--cf-text-lg);
}

.home-links__item-path {
  margin: 0;
  font-size: var(--cf-text-xs);
  color: var(--cf-color-text-muted);
}
</style>
