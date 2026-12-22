<script setup lang="ts">
import {
  ABSENT_THIRD_PARTIES_STATEMENT,
  BROWSER_STORAGE_INVENTORY,
  SERVER_RECORDS_INVENTORY,
  THIRD_PARTIES_INVENTORY,
  getComplianceIdentity,
} from '~/data/compliance'

definePageMeta({
  layout: 'compliance',
})

const identity = getComplianceIdentity()

useHead({
  title: 'Privacy Policy',
})
</script>

<template>
  <div class="privacy-policy">
    <header class="privacy-hero">
      <div class="privacy-hero__meta">
        <span class="privacy-eyebrow">Privacy &amp; trust</span>
        <CfBadge tone="accent">Effective {{ identity.effectiveDate }}</CfBadge>
      </div>
      <h1>Privacy Policy</h1>
      <p class="privacy-hero__lead">
        A clear view of what Akadi stores, what the backend defines, and which features are
        currently active.
      </p>
      <p class="privacy-hero__identity">
        This policy describes how <strong>{{ identity.appName }}</strong> (project code name
        <strong>{{ identity.projectCodeName }}</strong>, operated by
        <strong>{{ identity.companyName }}</strong>) handles information in your browser and
        through its API. Every statement below reflects the current codebase and
        specifications. <code>{{ identity.appUrl }}</code>
      </p>
    </header>

    <div class="privacy-summary" aria-label="Privacy overview">
      <article class="privacy-summary__card">
        <CfBadge tone="success">Active</CfBadge>
        <h2>Browser preferences</h2>
        <p>Consent choice and, if allowed, your light or dark theme.</p>
      </article>
      <article class="privacy-summary__card">
        <CfBadge tone="warning">Planned</CfBadge>
        <h2>Guest workspace</h2>
        <p>Academic records in browser storage are not active yet.</p>
      </article>
      <article class="privacy-summary__card">
        <CfBadge tone="info">API &amp; schema</CfBadge>
        <h2>Server records</h2>
        <p>See each record&rsquo;s status and documented deletion behavior below.</p>
      </article>
    </div>

    <CfAlert tone="info" title="Current website and planned workspace features">
      <p>
        Guest academic workspace storage and browser authentication storage are planned, not
        active. Server records marked as schema or API defined describe backend capabilities;
        they do not mean every related feature is currently available in this website.
      </p>
    </CfAlert>

    <div class="privacy-sections">
      <section id="browser-storage" class="privacy-section" aria-labelledby="browser-storage-title">
        <header class="privacy-section__heading">
          <span class="privacy-section__number" aria-hidden="true">01</span>
          <div>
            <h2 id="browser-storage-title">Information Stored in Your Browser</h2>
            <p>
              Active storage includes the cookie-consent choice and, when Preferences storage
              is allowed, the selected theme. The site does not currently store guest academic
              records in IndexedDB.
            </p>
          </div>
        </header>

        <div class="cf-table-wrap">
          <table class="cf-table">
            <thead>
              <tr>
                <th>Key / Mechanism</th>
                <th>Status</th>
                <th>Purpose &amp; Retention</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in BROWSER_STORAGE_INVENTORY" :key="item.key">
                <td>
                  <code>{{ item.key }}</code>
                  <div><small>{{ item.mechanism }} &middot; {{ item.category }}</small></div>
                </td>
                <td>
                  <CfBadge :tone="item.status === 'Active now' ? 'success' : 'warning'">
                    {{ item.status }}
                  </CfBadge>
                </td>
                <td>
                  <p>{{ item.purpose }}</p>
                  <p><small>Retention: {{ item.retention }}</small></p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="server-records" class="privacy-section" aria-labelledby="server-records-title">
        <header class="privacy-section__heading">
          <span class="privacy-section__number" aria-hidden="true">02</span>
          <div>
            <h2 id="server-records-title">Server Records in the API and Database Schema</h2>
            <p>
              The backend API (<code>copper-finch-api</code>) and Supabase PostgreSQL database
              schema (<code>v1.0.0.sql</code>) define these records. Statuses distinguish
              schema/API-defined features, planned records, and platform logs; they do not
              assert that every schema-backed feature is currently exposed through the website.
            </p>
          </div>
        </header>

        <div class="cf-table-wrap">
          <table class="cf-table">
            <thead>
              <tr>
                <th>Table / Source</th>
                <th>Status</th>
                <th>Data Recorded &amp; Deletion Behavior</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="record in SERVER_RECORDS_INVENTORY" :key="record.tableOrSource">
                <td><code>{{ record.tableOrSource }}</code></td>
                <td>
                  <CfBadge
                    :tone="
                      record.status === 'Schema & API defined'
                        ? 'info'
                        : record.status === 'Planned'
                          ? 'warning'
                          : 'neutral'
                    "
                  >
                    {{ record.status }}
                  </CfBadge>
                </td>
                <td>
                  <p><strong>Data:</strong> {{ record.dataRecorded }}</p>
                  <p><strong>Purpose:</strong> {{ record.purpose }}</p>
                  <p><strong>Deletion:</strong> {{ record.deletionBehavior }}</p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="contact-form" class="privacy-section" aria-labelledby="contact-form-title">
        <header class="privacy-section__heading">
          <span class="privacy-section__number" aria-hidden="true">03</span>
          <div>
            <h2 id="contact-form-title">Information You Enter on the Contact Page</h2>
            <p>
              The contact form uses your name, email address, selected topic, and message to
              prepare a draft in the browser. Submitting the form does not send it to Akadi
              or store it on a server or in browser storage.
            </p>
          </div>
        </header>
        <p>
          The page attempts to copy the prepared draft to your device clipboard. If clipboard
          access is unavailable or blocked, the draft is shown for manual copying. Clipboard
          contents are controlled by your browser and operating system. To contact us, paste
          the draft into an email addressed to
          <a :href="`mailto:${identity.contactEmail}`">{{ identity.contactEmail }}</a>.
        </p>
      </section>

      <section id="third-parties" class="privacy-section" aria-labelledby="third-parties-title">
        <header class="privacy-section__heading">
          <span class="privacy-section__number" aria-hidden="true">04</span>
          <div>
            <h2 id="third-parties-title">Third-Party Services</h2>
            <p>
              These providers are identified in deployment configuration, the API, or
              specifications. Data flows depend on the service and feature being used.
            </p>
          </div>
        </header>

        <div class="cf-table-wrap">
          <table class="cf-table">
            <thead>
              <tr>
                <th>Provider</th>
                <th>Role</th>
                <th>Data Shared</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="provider in THIRD_PARTIES_INVENTORY" :key="provider.name">
                <td>
                  <strong>{{ provider.name }}</strong>
                  <div><small>{{ provider.status }}</small></div>
                </td>
                <td>{{ provider.role }}</td>
                <td>
                  <p>{{ provider.dataShared }}</p>
                  <p><small>Code/Spec basis: {{ provider.reference }}</small></p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p class="privacy-note">{{ ABSENT_THIRD_PARTIES_STATEMENT }}</p>
      </section>

      <section id="data-protection" class="privacy-section" aria-labelledby="data-protection-title">
        <header class="privacy-section__heading">
          <span class="privacy-section__number" aria-hidden="true">05</span>
          <div>
            <h2 id="data-protection-title">How We Use and Protect Data</h2>
            <p>These safeguards and storage choices are reflected in the code and database policies.</p>
          </div>
        </header>

        <div class="privacy-controls">
          <article class="privacy-control">
            <span class="privacy-control__label">Account boundaries</span>
            <h3>Student data isolation</h3>
            <p>
              Server tables enforce Row-Level Security keyed by
              <code>student_uuid = auth.uid()</code>. The API assigns
              <code>student_uuid</code> and <code>created_by</code> from the authenticated
              session rather than trusting client-supplied owner IDs.
            </p>
          </article>
          <article class="privacy-control">
            <span class="privacy-control__label">Browser choices</span>
            <h3>Storage and consent</h3>
            <p>
              Cookie consent and theme preferences are stored in the browser as described
              above. The optional aggregate-analytics consent category is inactive, and no
              third-party behavioral analytics SDK is installed or called by the web or API
              code.
            </p>
          </article>
          <article class="privacy-control">
            <span class="privacy-control__label">API operation</span>
            <h3>Access and errors</h3>
            <p>
              The API resolves bearer credentials on the server and derives the student
              identifier from the authenticated account. Unexpected errors receive generic
              public messages while server-side error logs are written.
            </p>
          </article>
        </div>
      </section>

      <section id="retention" class="privacy-section privacy-section--compact" aria-labelledby="retention-title">
        <header class="privacy-section__heading">
          <span class="privacy-section__number" aria-hidden="true">06</span>
          <div>
            <h2 id="retention-title">Retention and Deletion</h2>
            <p>
              Browser-stored preferences remain until you opt out where applicable or clear
              site data. Server-record deletion behavior and platform log retention are
              described in the inventories above.
            </p>
          </div>
        </header>
        <NuxtLink class="privacy-action" to="/data-deletion">
          Read data deletion instructions
          <span aria-hidden="true">&rarr;</span>
        </NuxtLink>
      </section>

      <section id="contact" class="privacy-contact" aria-labelledby="contact-title">
        <div>
          <span class="privacy-eyebrow">Questions?</span>
          <h2 id="contact-title">Contact us about privacy</h2>
          <p>For privacy inquiries or data rights requests, email our privacy contact.</p>
          <p>Or use the <NuxtLink to="/contact">contact page</NuxtLink> to prepare an email draft.</p>
        </div>
        <a class="privacy-contact__link" :href="`mailto:${identity.contactEmail}`">
          {{ identity.contactEmail }}
        </a>
      </section>
    </div>
  </div>
</template>

<style scoped>
.privacy-policy {
  display: grid;
  gap: var(--cf-space-6);
}

.privacy-hero {
  padding: var(--cf-space-6);
  border: 1px solid var(--cf-color-border);
  border-radius: var(--cf-radius-lg);
  background: var(--cf-color-surface-subtle);
}

.privacy-hero__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--cf-space-3);
  margin-bottom: var(--cf-space-5);
}

.privacy-eyebrow,
.privacy-control__label {
  color: var(--cf-color-accent-ink);
  font-size: var(--cf-text-xs);
  font-weight: var(--cf-weight-bold);
  text-transform: uppercase;
}

.privacy-hero h1 {
  margin-bottom: var(--cf-space-3);
  font-size: var(--cf-text-4xl);
}

.privacy-hero__lead {
  margin-bottom: var(--cf-space-4);
  color: var(--cf-color-text);
  font-size: var(--cf-text-lg);
  line-height: var(--cf-leading-snug);
}

.privacy-hero__identity {
  margin-bottom: 0;
  color: var(--cf-color-text-muted);
  font-size: var(--cf-text-sm);
}

.privacy-summary {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--cf-space-3);
}

.privacy-summary__card {
  min-width: 0;
  padding: var(--cf-space-4);
  border: 1px solid var(--cf-color-border);
  border-radius: var(--cf-radius-md);
  background: var(--cf-color-surface);
  box-shadow: var(--cf-shadow-sm);
}

.privacy-summary__card h2 {
  margin: var(--cf-space-3) 0 var(--cf-space-2);
  border-top: 0;
  padding-top: 0;
  font-size: var(--cf-text-base);
  line-height: var(--cf-leading-snug);
}

.privacy-summary__card p {
  margin-bottom: 0;
  color: var(--cf-color-text-muted);
  font-size: var(--cf-text-sm);
}

.privacy-sections {
  display: grid;
  gap: var(--cf-space-5);
}

.privacy-section,
.privacy-contact {
  min-width: 0;
  padding: var(--cf-space-6);
  border: 1px solid var(--cf-color-border);
  border-radius: var(--cf-radius-lg);
  background: var(--cf-color-surface);
  box-shadow: var(--cf-shadow-sm);
}

.privacy-section__heading {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  gap: var(--cf-space-4);
  margin-bottom: var(--cf-space-5);
}

.privacy-section__number {
  display: inline-flex;
  width: var(--cf-space-10);
  height: var(--cf-space-10);
  align-items: center;
  justify-content: center;
  border-radius: var(--cf-radius-pill);
  background: var(--cf-color-accent-soft);
  color: var(--cf-color-accent-ink);
  font-size: var(--cf-text-sm);
  font-weight: var(--cf-weight-bold);
}

.privacy-section__heading h2,
.privacy-contact h2 {
  margin: 0 0 var(--cf-space-2);
  border-top: 0;
  padding-top: 0;
  font-size: var(--cf-text-xl);
}

.privacy-section__heading p,
.privacy-contact p {
  margin-bottom: 0;
  color: var(--cf-color-text-muted);
  font-size: var(--cf-text-sm);
}

.privacy-section .cf-table-wrap {
  margin-bottom: 0;
}

.privacy-section .cf-table p:last-child {
  margin-bottom: 0;
}

.privacy-note {
  margin: var(--cf-space-4) 0 0;
  color: var(--cf-color-text-muted);
  font-size: var(--cf-text-sm);
}

.privacy-controls {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--cf-space-3);
}

.privacy-control {
  padding: var(--cf-space-4);
  border: 1px solid var(--cf-color-border);
  border-radius: var(--cf-radius-md);
  background: var(--cf-color-surface-subtle);
}

.privacy-control h3 {
  margin: var(--cf-space-2) 0;
  font-size: var(--cf-text-base);
}

.privacy-control p {
  margin-bottom: 0;
  color: var(--cf-color-text-muted);
  font-size: var(--cf-text-sm);
}

.privacy-action {
  display: inline-flex;
  align-items: center;
  gap: var(--cf-space-2);
  margin-left: calc(var(--cf-space-10) + var(--cf-space-4));
  font-weight: var(--cf-weight-semibold);
}

.privacy-action span {
  transition: transform var(--cf-transition-fast);
}

.privacy-action:hover span {
  transform: translateX(var(--cf-space-1));
}

.privacy-contact {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--cf-space-4);
  background: var(--cf-color-secondary-soft);
}

.privacy-contact h2 {
  margin-top: var(--cf-space-2);
}

.privacy-contact__link {
  font-weight: var(--cf-weight-semibold);
  overflow-wrap: anywhere;
}

@media (max-width: 700px) {
  .privacy-summary,
  .privacy-controls {
    grid-template-columns: 1fr;
  }

  .privacy-hero,
  .privacy-section,
  .privacy-contact {
    padding: var(--cf-space-4);
  }

  .privacy-hero h1 {
    font-size: var(--cf-text-3xl);
  }

  .privacy-section__heading {
    gap: var(--cf-space-3);
  }

  .privacy-action {
    margin-left: 0;
  }
}
</style>
