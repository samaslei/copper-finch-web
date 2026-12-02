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

    <CfAlert tone="info" title="No sign-in required for core compliance or guest planning">
      <p>
        You can view all compliance pages without an account. Per our business logic
        specifications, guest student records are intended to stay on your device unless you
        choose to register and synchronize with an account.
      </p>
    </CfAlert>

    <h2>1. Information Stored in Your Browser</h2>
    <p>
      The table below lists every browser storage key currently active in
      <code>copper-finch-web</code> as well as local storage mechanisms defined in the
      product specifications for upcoming workspace and authentication features.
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

    <h2>2. What the Server Will Record</h2>
    <p>
      When you use online endpoints or sign in for cloud backup and synchronization, the
      backend API (<code>copper-finch-api</code>) and Supabase PostgreSQL database schema
      (<code>v1.0.0.sql</code>) define the following server-side records.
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
      Only the hosting and database infrastructure configured in the repository and
      specifications is used to operate the service:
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
        <strong>No sale or ad profiling:</strong> Identifiable academic records are never sold
        or used for advertising. Any future aggregate usage metrics will evaluate overall app
        health without analyzing individual students&rsquo; grades.
      </li>
      <li>
        <strong>Error log hygiene:</strong> Server error handlers return generic public
        messages and do not expose internal database exceptions to clients.
      </li>
    </ul>

    <h2>5. Retention, Deletion, and Applicable Law</h2>
    <p>
      You may clear browser-stored preferences at any time via site storage controls, or
      request deletion of account and server-side records on our
      <NuxtLink to="/data-deletion">Data Deletion</NuxtLink> page. Applicable privacy
      obligations, including the Philippine Data Privacy Act where relevant, apply to the
      collection and retention of personal data.
    </p>

    <h2>6. Contact</h2>
    <p>
      For privacy inquiries or data rights requests, email
      <a :href="`mailto:${identity.contactEmail}`">{{ identity.contactEmail }}</a>.
    </p>
  </div>
</template>
