<script setup lang="ts">
import { COMPLIANCE_NAV_LINKS, getComplianceIdentity } from '~/data/compliance'

const identity = getComplianceIdentity()
</script>

<template>
  <div class="site-shell">
    <SiteHeader />

    <main class="site-main">
      <div class="cf-container">
        <div class="compliance-layout">
          <aside class="compliance-sidebar" aria-label="Compliance documents">
            <CfCard padding="compact" subtle>
              <p class="compliance-sidebar__eyebrow">Compliance &amp; Trust</p>
              <nav class="compliance-sidebar__nav">
                <NuxtLink
                  v-for="link in COMPLIANCE_NAV_LINKS"
                  :key="link.to"
                  :to="link.to"
                  class="compliance-sidebar__link"
                >
                  {{ link.label }}
                </NuxtLink>
              </nav>

              <dl class="compliance-sidebar__meta">
                <div>
                  <dt>Application</dt>
                  <dd>{{ identity.appName }}</dd>
                </div>
                <div>
                  <dt>Public URL</dt>
                  <dd><code>{{ identity.appUrl }}</code></dd>
                </div>
                <div>
                  <dt>Effective date</dt>
                  <dd>{{ identity.effectiveDate }}</dd>
                </div>
                <div>
                  <dt>Contact</dt>
                  <dd>
                    <a :href="`mailto:${identity.contactEmail}`">
                      {{ identity.contactEmail }}
                    </a>
                  </dd>
                </div>
              </dl>
            </CfCard>
          </aside>

          <article class="compliance-article cf-prose">
            <slot />
          </article>
        </div>
      </div>
    </main>

    <SiteFooter />
  </div>
</template>

<style scoped>
.site-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.site-main {
  flex: 1 0 auto;
  padding-block: var(--cf-space-10) var(--cf-space-12);
}

.compliance-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--cf-space-8);
  align-items: start;
}

@media (min-width: 900px) {
  .compliance-layout {
    grid-template-columns: 17rem minmax(0, 1fr);
  }

  .compliance-sidebar {
    position: sticky;
    top: 5.5rem;
  }
}

.compliance-sidebar__eyebrow {
  margin: 0 0 var(--cf-space-3);
  font-size: var(--cf-text-xs);
  font-weight: var(--cf-weight-bold);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--cf-color-accent-ink);
}

.compliance-sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: var(--cf-space-1);
  margin-bottom: var(--cf-space-5);
}

.compliance-sidebar__link {
  display: block;
  padding: var(--cf-space-2) var(--cf-space-3);
  border-radius: var(--cf-radius-sm);
  font-size: var(--cf-text-sm);
  font-weight: var(--cf-weight-medium);
  color: var(--cf-color-text);
  text-decoration: none;
}

.compliance-sidebar__link:hover {
  background-color: var(--cf-color-surface);
}

.compliance-sidebar__link.router-link-active {
  background-color: var(--cf-color-surface);
  color: var(--cf-color-accent-ink);
  font-weight: var(--cf-weight-semibold);
  border: 1px solid var(--cf-color-border);
}

.compliance-sidebar__meta {
  margin: 0;
  padding-top: var(--cf-space-4);
  border-top: 1px solid var(--cf-color-border);
  display: flex;
  flex-direction: column;
  gap: var(--cf-space-3);
  font-size: var(--cf-text-xs);
}

.compliance-sidebar__meta dt {
  font-weight: var(--cf-weight-semibold);
  color: var(--cf-color-text-muted);
}

.compliance-sidebar__meta dd {
  margin: var(--cf-space-1) 0 0;
  color: var(--cf-color-text);
  word-break: break-word;
}

.compliance-article :deep(h2) {
  margin-top: var(--cf-space-8);
  padding-top: var(--cf-space-4);
  border-top: 1px solid var(--cf-color-border);
}

.compliance-article :deep(h3) {
  margin-top: var(--cf-space-6);
}
</style>
