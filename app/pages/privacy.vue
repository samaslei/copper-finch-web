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
  <div>
    <CfBadge tone="accent">Effective {{ identity.effectiveDate }}</CfBadge>
    <h1>Privacy Policy</h1>
    <p>
      This Privacy Policy explains how <strong>{{ identity.appName }}</strong> (project code
      name <strong>{{ identity.projectCodeName }}</strong>, operated by
      <strong>{{ identity.companyName }}</strong> at <code>{{ identity.appUrl }}</code>)
      handles information in your browser and on our servers. Every statement below reflects
      the current codebase and specifications.
    </p>

    <CfAlert tone="info" title="Current website and planned workspace features">
      <p>
        The active browser storage used by this website is listed below. Guest academic
        workspace storage and browser authentication storage are planned, not active. Server
        records marked as schema or API defined describe backend capabilities; they do not
        mean every related feature is currently available in this website.
      </p>
    </CfAlert>

    <h2>1. Information Stored in Your Browser</h2>
    <p>
      The table below distinguishes browser storage currently active in
      <code>copper-finch-web</code> from storage mechanisms defined in the product
      specifications for planned workspace and authentication features. Active storage
      includes the cookie-consent choice and, when Preferences storage is allowed, the
      selected theme. The site does not currently store guest academic records in IndexedDB.
    </p>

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

    <h2>2. Server Records in the API and Database Schema</h2>
    <p>
      The backend API (<code>copper-finch-api</code>) and Supabase PostgreSQL database schema
      (<code>v1.0.0.sql</code>) define the records below. The status column distinguishes
      schema/API-defined features, planned records, and platform logs; it does not assert that
      every schema-backed feature is currently exposed through the website.
    </p>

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

    <h2>3. Third-Party Services</h2>
    <p>
      The following providers are identified in the deployment configuration, API, or
      specifications. Data flows depend on the service and feature being used, as described
      for each provider:
    </p>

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

    <p>{{ ABSENT_THIRD_PARTIES_STATEMENT }}</p>

    <h2>4. How We Use and Protect Data</h2>
    <ul>
      <li>
        <strong>Student isolation:</strong> Server tables enforce Row-Level Security keyed by
        <code>student_uuid = auth.uid()</code>, and <code>copper-finch-api</code> assigns
        <code>student_uuid</code> and <code>created_by</code> from the authenticated session
        rather than trusting client-supplied owner IDs.
      </li>
      <li>
        <strong>Storage and consent:</strong> Cookie consent and theme preferences are stored
        in the browser as described above. The optional aggregate-analytics consent category
        is inactive, and no third-party behavioral analytics SDK is installed or called by
        the web or API code.
      </li>
      <li>
        <strong>API access and errors:</strong> The API resolves bearer credentials on the
        server and derives the student identifier from the authenticated account. Database
        row-level security policies scope student records to that identifier. API error
        handlers return generic public messages for unexpected errors and write server-side
        error logs.
      </li>
    </ul>

    <h2>5. Retention and Deletion</h2>
    <p>
      Browser-stored preferences remain until you opt out where applicable or clear site data.
      Server-record deletion behavior and platform log retention are described in the tables
      above. You can find instructions for requesting account and server-record deletion on
      our <NuxtLink to="/data-deletion">Data Deletion</NuxtLink> page.
    </p>

    <h2>6. Contact</h2>
    <p>
      For privacy inquiries or data rights requests, email
      <a :href="`mailto:${identity.contactEmail}`">{{ identity.contactEmail }}</a>.
    </p>
  </div>
</template>
