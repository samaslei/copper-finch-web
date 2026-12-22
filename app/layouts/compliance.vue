<script setup lang="ts">
import { COMPLIANCE_NAV_LINKS, getComplianceIdentity } from '~/data/compliance'

const identity = getComplianceIdentity()
const copyrightYear = 2026
const { openManageModal } = useCookieConsent()

useHead({
  htmlAttrs: {
    class: 'akadi-doc',
  },
})
</script>

<template>
  <div class="doc">
    <div class="wrap">
      <header class="doc-head site-header">
        <NuxtLink to="/" class="doc-brand" aria-label="Akadi home">
          <img src="/img/logo-dark.png" alt="Akadi" width="720" height="282">
        </NuxtLink>
        <nav aria-label="Main navigation">
          <NuxtLink to="/#features">Features</NuxtLink>
          <NuxtLink to="/#how">How it works</NuxtLink>
          <NuxtLink to="/#faq">FAQ</NuxtLink>
        </nav>
      </header>
    </div>

    <main class="doc-main compliance-layout">
      <article class="doc-article">
        <slot />
      </article>
    </main>

    <div class="wrap">
      <footer class="doc-foot site-footer">
        <p class="doc-copyright">
          &copy; {{ copyrightYear }} {{ identity.companyName }}. All rights reserved.
        </p>
        <nav class="doc-links" aria-label="Legal and site links">
          <NuxtLink to="/about">About</NuxtLink>
          <NuxtLink to="/contact">Contact</NuxtLink>
          <NuxtLink v-for="link in COMPLIANCE_NAV_LINKS" :key="link.to" :to="link.to">
            {{ link.label }}
          </NuxtLink>
          <NuxtLink to="/">Home</NuxtLink>
          <button type="button" class="doc-cookie-btn" @click="openManageModal">
            Cookie settings
          </button>
        </nav>
      </footer>
    </div>
  </div>
</template>

<style scoped>
.doc {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--cf-color-bg);
  color: var(--cf-color-text);
  font-family: var(--cf-font-sans);
  font-size: var(--cf-text-base);
  line-height: var(--cf-leading-relaxed);
}

.doc a {
  color: var(--cf-color-accent);
  text-decoration: none;
}

.doc a:hover {
  text-decoration: underline;
}

.wrap {
  width: 100%;
  max-width: var(--cf-container-max);
  margin-inline: auto;
  padding-inline: var(--cf-space-6);
}

.doc-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--cf-space-4);
  padding-block: var(--cf-space-5);
  border-bottom: 1px solid var(--cf-color-border);
}

.doc-brand {
  display: inline-flex;
  flex: 0 0 auto;
  line-height: 0;
}

.doc-brand img {
  display: block;
  width: auto;
  height: var(--cf-space-12);
}

.doc-head nav {
  display: flex;
  flex-wrap: wrap;
  gap: var(--cf-space-5);
}

.doc-head nav a {
  color: var(--cf-color-text-muted);
  font-size: var(--cf-text-sm);
  font-weight: var(--cf-weight-medium);
}

.doc-main {
  width: 100%;
  max-width: var(--cf-prose-max);
  flex: 1 0 auto;
  margin: var(--cf-space-16) auto;
  padding-inline: var(--cf-space-6);
}

.doc-article :deep(h1),
.doc-article :deep(h2),
.doc-article :deep(h3) {
  color: var(--cf-color-text);
  line-height: var(--cf-leading-tight);
  font-weight: var(--cf-weight-bold);
}

.doc-article :deep(h1) {
  margin: var(--cf-space-4) 0;
  font-size: var(--cf-text-4xl);
}

.doc-article :deep(h2) {
  margin: var(--cf-space-8) 0 var(--cf-space-2);
  padding-top: 0;
  border-top: 0;
  font-size: var(--cf-text-2xl);
}

.doc-article :deep(h3) {
  margin: var(--cf-space-5) 0 var(--cf-space-2);
  font-size: var(--cf-text-lg);
}

.doc-article :deep(h1 + p) {
  color: var(--cf-color-text-muted);
  font-size: var(--cf-text-lg);
}

.doc-article :deep(p),
.doc-article :deep(li) {
  color: var(--cf-color-text-muted);
}

.doc-article :deep(strong) {
  color: var(--cf-color-text);
}

.doc-article :deep(ul),
.doc-article :deep(ol) {
  padding-left: var(--cf-space-6);
}

.doc-article :deep(li + li) {
  margin-top: var(--cf-space-2);
}

.doc-article :deep(code) {
  background: var(--cf-color-surface);
  border-radius: var(--cf-radius-sm);
  padding: var(--cf-space-1) var(--cf-space-2);
  color: var(--cf-color-text);
}

.doc-article :deep(.cf-table-wrap) {
  border-radius: var(--cf-radius-lg);
}

.doc-article :deep(.eyebrow) {
  display: inline-block;
  padding: var(--cf-space-1) var(--cf-space-3);
  border: 1px solid var(--cf-color-border);
  border-radius: var(--cf-radius-pill);
  background: var(--cf-color-surface-subtle);
  color: var(--cf-color-accent);
  font-size: var(--cf-text-xs);
  font-weight: var(--cf-weight-bold);
  text-transform: uppercase;
}

.doc-article :deep(.lead) {
  color: var(--cf-color-text-muted);
  font-size: var(--cf-text-lg);
}

.doc-article :deep(.panel) {
  margin-block: var(--cf-space-6);
  padding: var(--cf-space-6);
  border: 1px solid var(--cf-color-border);
  border-radius: var(--cf-radius-lg);
  background: var(--cf-color-surface);
  box-shadow: var(--cf-shadow-sm);
}

.doc-article :deep(.panel h2:first-child) {
  margin-top: 0;
}

.doc-article :deep(.note) {
  margin-block: var(--cf-space-6);
  padding: var(--cf-space-4);
  border-left: 3px solid var(--cf-color-accent);
  border-radius: 0 var(--cf-radius-md) var(--cf-radius-md) 0;
  background: var(--cf-color-surface-subtle);
  color: var(--cf-color-text-muted);
  font-size: var(--cf-text-sm);
}

.doc-article :deep(.btn) {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--cf-space-3) var(--cf-space-5);
  border: 1px solid var(--cf-color-accent);
  border-radius: var(--cf-radius-pill);
  background: var(--cf-color-accent);
  color: var(--cf-color-text-inverse);
  font: inherit;
  font-weight: var(--cf-weight-semibold);
  cursor: pointer;
}

.doc-article :deep(.btn:hover) {
  border-color: var(--cf-color-accent-hover);
  background: var(--cf-color-accent-hover);
  color: var(--cf-color-text-inverse);
  text-decoration: none;
}

.doc-article :deep(label) {
  display: block;
  margin: var(--cf-space-4) 0 var(--cf-space-1);
  color: var(--cf-color-text);
  font-size: var(--cf-text-sm);
  font-weight: var(--cf-weight-semibold);
}

.doc-article :deep(input),
.doc-article :deep(textarea),
.doc-article :deep(select) {
  width: 100%;
  padding: var(--cf-space-3);
  border: 1px solid var(--cf-color-border-strong);
  border-radius: var(--cf-radius-md);
  background: var(--cf-color-surface-subtle);
  color: var(--cf-color-text);
  font: inherit;
}

.doc-article :deep(textarea) {
  resize: vertical;
}

.doc-article :deep(.formrow) {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--cf-space-4);
}

.doc-article :deep(.form-note) {
  margin-block: var(--cf-space-4);
  font-size: var(--cf-text-sm);
}

.doc-article :deep(.prepared-message) {
  margin-top: var(--cf-space-4);
}

.doc-article :deep(.developers) {
  margin-top: var(--cf-space-8);
}

.doc-article :deep(.developers h3) {
  color: var(--cf-color-accent);
}

.doc-foot {
  padding-block: var(--cf-space-5) var(--cf-space-8);
  border-top: 1px solid var(--cf-color-border);
  color: var(--cf-color-text-muted);
  font-size: var(--cf-text-sm);
}

.doc-copyright {
  margin: 0;
}

.doc-links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--cf-space-4);
  margin-top: var(--cf-space-3);
}

.doc-cookie-btn {
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--cf-color-accent);
  font: inherit;
  cursor: pointer;
}

.doc-cookie-btn:hover {
  text-decoration: underline;
}

@media (max-width: 600px) {
  .doc-head {
    align-items: flex-start;
    flex-direction: column;
    gap: var(--cf-space-4);
  }

  .doc-head nav {
    gap: var(--cf-space-4);
  }

  .doc-main {
    margin-block: var(--cf-space-10) var(--cf-space-12);
    padding-inline: var(--cf-space-5);
  }

  .doc-article :deep(h1) {
    font-size: var(--cf-text-3xl);
  }

  .doc-article :deep(.formrow) {
    grid-template-columns: 1fr;
  }
}
</style>
