<script setup lang="ts">
import {
  BROWSER_STORAGE_INVENTORY,
  SERVER_RECORDS_INVENTORY,
  THIRD_PARTIES_INVENTORY,
  getComplianceIdentity,
} from '~/data/compliance'

definePageMeta({ layout: 'compliance' })

const identity = getComplianceIdentity()

useHead({ title: 'Privacy Policy' })
</script>

<template>
  <div>
    <span class="eyebrow">Your information</span>
    <h1>Privacy Policy</h1>
    <p class="lead">
      How Akadi handles information on this website and how the product specifications
      describe future or API-backed features.
    </p>
    <p>Effective {{ identity.effectiveDate }}</p>

    <h2>1. Who Is Responsible for Your Information?</h2>
    <p>
      This website identifies the service as <strong>{{ identity.appName }}</strong>,
      operated under the name <strong>{{ identity.companyName }}</strong>. The website
      configuration does not identify a separate legal entity or a named Data Protection
      Officer. For privacy questions, use the contact details in Section 13.
    </p>

    <h2>2. Information We Process</h2>
    <p>Information handled by the current website includes:</p>
    <ul>
      <li>
        <strong>Browser preferences:</strong> your cookie-consent decision and, when allowed,
        your selected theme, as listed in the browser storage inventory below.
      </li>
      <li>
        <strong>Contact form draft:</strong> the name, email address, topic, and message you
        enter are assembled in the page to prepare a draft. The form does not send the draft
        to Akadi or save it to server or browser storage; it attempts to copy the draft to
        your clipboard.
      </li>
      <li>
        <strong>Website operations:</strong> the configured hosting provider may receive
        ordinary request information when serving the site, as described in the provider
        inventory.
      </li>
    </ul>
    <p>
      The API and database specifications also define the following record types. Their
      inclusion describes documented backend capabilities; it does not mean every feature
      is available through this website or that every listed record is currently collected.
    </p>
    <div class="cf-table-wrap">
      <table class="cf-table">
        <thead>
          <tr>
            <th>Record / source</th>
            <th>Status</th>
            <th>Information and documented purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="record in SERVER_RECORDS_INVENTORY" :key="record.tableOrSource">
            <td><code>{{ record.tableOrSource }}</code></td>
            <td>{{ record.status }}</td>
            <td>
              <p><strong>Information:</strong> {{ record.dataRecorded }}</p>
              <p><strong>Purpose:</strong> {{ record.purpose }}</p>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      The current website does not ask for university portal credentials or import grades
      from school portals.
    </p>

    <h2>3. How Information Is Collected and Stored</h2>
    <h3>Website use</h3>
    <p>
      The website stores consent and, when permitted, theme preferences in browser
      <code>localStorage</code>. It sets no HTTP cookies. Contact form information is
      assembled temporarily in the page and offered for copying; it is not transmitted by
      the form. If you choose to email the draft, your email application and email provider
      handle that message.
    </p>
    <div class="cf-table-wrap">
      <table class="cf-table">
        <thead>
          <tr>
            <th>Storage</th>
            <th>Status</th>
            <th>Purpose and retention</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in BROWSER_STORAGE_INVENTORY" :key="item.key">
            <td>
              <code>{{ item.key }}</code>
              <div><small>{{ item.mechanism }} · {{ item.category }}</small></div>
            </td>
            <td>{{ item.status }}</td>
            <td>
              <p>{{ item.purpose }}</p>
              <p><small>{{ item.retention }}</small></p>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <h3>Guest and registered use</h3>
    <p>
      Guest academic-record storage and browser authentication storage are marked as planned
      in the inventory; they are not active in this web client. The API defines
      bearer-authenticated routes and server records, but this website does not currently
      provide student sign-up, sign-in, or synchronization screens.
    </p>

    <h2>4. Purposes and Legal Bases</h2>
    <p>
      On this website, the consent preference is used to retain the choice you make, and the
      optional theme preference is used to remember your selected appearance. The contact
      form prepares a message for you to copy and send yourself.
    </p>
    <p>
      The API and database inventory describes technical purposes for documented records.
      This policy reports those technical purposes and does not claim that inactive or
      unexposed API flows are currently operating.
    </p>

    <h2>5. Sharing and Recipients</h2>
    <p>
      The following providers are named in deployment configuration, API code, or project
      specifications. Status and data descriptions distinguish configured infrastructure
      from features that are not exposed by this website.
    </p>
    <div class="cf-table-wrap">
      <table class="cf-table">
        <thead>
          <tr>
            <th>Provider</th>
            <th>Role and status</th>
            <th>Documented data flow</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="provider in THIRD_PARTIES_INVENTORY" :key="provider.name">
            <td><strong>{{ provider.name }}</strong></td>
            <td>{{ provider.role }} · {{ provider.status }}</td>
            <td>
              <p>{{ provider.dataShared }}</p>
              <p><small>Basis: {{ provider.reference }}</small></p>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      Submitting the contact form does not transmit its contents to these providers through
      an Akadi form endpoint; the form has no such endpoint.
    </p>

    <h2>6. International Transfers</h2>
    <p>
      The web repository does not document the processing locations for each provider or
      establish a complete data-transfer map. We therefore cannot confirm a specific storage
      country or international transfer arrangement from this website's code and
      specifications.
    </p>

    <h2>7. Retention and Disposal</h2>
    <ul>
      <li>
        <strong>Browser preferences:</strong> remain in your browser until you opt out where
        applicable or clear site data, as described in the storage inventory.
      </li>
      <li>
        <strong>Contact form draft:</strong> is not submitted to Akadi or saved to browser
        storage by the form. A copied draft remains subject to your browser and operating
        system clipboard behavior.
      </li>
      <li>
        <strong>API-defined records:</strong> the documented deletion behavior is described
        on the <NuxtLink to="/data-deletion">Data Deletion</NuxtLink> page and in the record
        inventory. Those backend definitions do not mean this website currently exposes the
        related account features.
      </li>
      <li>
        <strong>Operational logs:</strong> the repository identifies hosting and API logs
        but does not publish a single retention period for all providers.
      </li>
    </ul>

    <h2>8. Security and Personal Data Breaches</h2>
    <p>
      The API code and database policies define bearer-token checks, student-scoped
      authorization, and Row-Level Security for protected records. These controls describe
      the documented API implementation; they are not a guarantee of absolute security or
      a statement that all API features are available through this website.
    </p>
    <p>
      This web repository does not document an end-to-end breach notification procedure or
      commit to a specific notification timeline.
    </p>

    <h2>9. Privacy Requests</h2>
    <p>
      The contact page lets you prepare a message about privacy, access or correction, or
      data deletion. It does not submit requests automatically. Send a prepared message to
      <a :href="`mailto:${identity.contactEmail}`">{{ identity.contactEmail }}</a>. Which
      rights apply depends on the circumstances and applicable law; this page does not
      promise a particular outcome or response period.
    </p>

    <h2>10. Account Deletion and Data Control</h2>
    <p>
      This web client does not currently provide student accounts or guest academic-record
      storage. For browser preferences, use cookie settings or clear the relevant site data.
      The API and database specifications document account deletion behavior for
      account-backed records; current request instructions are on the
      <NuxtLink to="/data-deletion">Data Deletion</NuxtLink> page.
    </p>

    <h2>11. Children and Minors</h2>
    <p>
      Product materials describe Akadi as a student-focused academic planner. The website
      does not request a visitor's age in its contact form. The repository does not specify
      an age-verification flow or an age-specific data-processing workflow.
    </p>

    <h2>12. Changes to This Policy</h2>
    <p>
      This page's effective date is supplied by the public compliance configuration.
      Storage keys, server-record definitions, deletion behavior, or providers should be
      reflected here when they change.
    </p>

    <h2>13. Contact and Complaints</h2>
    <p>
      For privacy questions or requests, contact {{ identity.companyName }} at
      <a :href="`mailto:${identity.contactEmail}`">{{ identity.contactEmail }}</a>, or use
      the <NuxtLink to="/contact">contact page</NuxtLink> to prepare an email draft.
    </p>
    <p>
      The website does not identify a separate legal entity or designated Data Protection
      Officer. The provider references above identify their documented roles and sources;
      they are not links to provider privacy notices.
    </p>
  </div>
</template>
